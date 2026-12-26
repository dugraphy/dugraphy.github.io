/* 스크롤 효과 (마우스 효과 없음): 진행 바 · 히어로 · 마퀴 · 등장 · 카운트업 · 제목 슬라이드 · 항목 강조 · 스크롤 스파이 */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (reduce) return;

  // 0) 리니어 스크롤(Lenis): 휠을 부드럽게 보간. 터치 기기는 기본(네이티브) 스크롤 유지
  let lenis = null;
  if (window.Lenis && !matchMedia("(pointer:coarse)").matches) {
    lenis = new Lenis({ lerp: .09, wheelMultiplier: 1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const t = document.querySelector(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: a.getAttribute("href") === "#top" ? 0 : -70, duration: 1.3 });
    });
    // 팝업이 열려 있는 동안엔 뒤 페이지 스크롤 정지
    const dlgs = [...document.querySelectorAll("dialog")];
    const sync = () => dlgs.some(d => d.open) ? lenis.stop() : lenis.start();
    dlgs.forEach(d => { new MutationObserver(sync).observe(d, { attributes: true, attributeFilter: ["open"] }); });
  }

  // 1) 스크롤 진행 바
  const bar = document.createElement("div");
  bar.className = "fx-bar";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2) 히어로 제목: 글자가 한 자씩 튀어 오름
  const h1 = $("#hero-title");
  if (h1) {
    let n = 0;
    const split = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        [...c.textContent].forEach(ch => {
          const s = document.createElement("span"), code = ch.charCodeAt(0) - 0xAC00;
          if (code >= 0 && code <= 11171) {          // 한글 음절: 글자 모양(획 덩어리)대로 조각내기 — buildPieces()가 채움
            s.className = "syl";
            s.innerHTML = `<span class="real">${ch}</span>`;
          } else { s.className = "ch"; s.textContent = ch; }
          s.style.setProperty("--i", n++);
          f.appendChild(s);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== "BR") split(c);
    });
    h1.setAttribute("aria-label", h1.textContent);
    split(h1);
    $$(".syl, .ch", h1).forEach(e => e.setAttribute("aria-hidden", "true"));
    h1.classList.add("split");
    // 글자를 실제 글꼴로 그린 뒤, 서로 붙어 있지 않은 획 덩어리(자음·모음)별로 분리해서 조각으로 만든다
    const buildPieces = () => {
      const S = Math.max(2, (devicePixelRatio || 1) * 1.6);
      $$(".syl", h1).forEach(syl => {
        const real = $(".real", syl), ch = real.textContent, cs = getComputedStyle(real);
        const size = parseFloat(cs.fontSize), H = real.offsetHeight;
        const cv = document.createElement("canvas"), ctx = cv.getContext("2d", { willReadFrequently: true });
        ctx.font = `${cs.fontWeight} ${size * S}px ${cs.fontFamily}`;
        const adv = ctx.measureText(ch).width / S, W = Math.ceil(adv) + 2;
        cv.width = Math.ceil(W * S); cv.height = Math.ceil(H * S);
        ctx.font = `${cs.fontWeight} ${size * S}px ${cs.fontFamily}`;
        ctx.fillStyle = cs.color; ctx.textBaseline = "alphabetic";
        const m = ctx.measureText(ch), asc = m.fontBoundingBoxAscent ?? size * .88, desc = m.fontBoundingBoxDescent ?? size * .12;
        ctx.fillText(ch, 1 * S, (cv.height - (asc + desc)) / 2 + asc);
        const img = ctx.getImageData(0, 0, cv.width, cv.height), d = img.data, w = cv.width, h = cv.height;
        const lab = new Int32Array(w * h), comps = [];
        for (let i = 0; i < w * h; i++) {
          if (lab[i] || d[i * 4 + 3] < 8) continue;
          const id = comps.length + 1, stack = [i], px = [];
          lab[i] = id;
          while (stack.length) {
            const p = stack.pop(); px.push(p);
            const x = p % w, y = (p / w) | 0;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
              const q = ny * w + nx;
              if (!lab[q] && d[q * 4 + 3] >= 8) { lab[q] = id; stack.push(q); }
            }
          }
          comps.push(px);
        }
        $$(".jm", syl).forEach(e => e.remove());
        comps.forEach(px => {
          const c2 = document.createElement("canvas"); c2.width = w; c2.height = h;
          const x2 = c2.getContext("2d"), o = x2.createImageData(w, h);
          for (const p of px) { const k = p * 4; o.data[k] = d[k]; o.data[k + 1] = d[k + 1]; o.data[k + 2] = d[k + 2]; o.data[k + 3] = d[k + 3]; }
          x2.putImageData(o, 0, 0);
          c2.className = "jm"; c2.style.width = W + "px"; c2.style.left = "-1px"; c2.style.height = H + "px";
          syl.appendChild(c2);
        });
        syl.style.setProperty("--w", adv + "px");
      });
      if (window.__fxFrame) window.__fxFrame();
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(buildPieces);
    let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(buildPieces, 250); });
    // 조각(캔버스)은 만들 때의 글자색으로 칠해지므로, 테마(라이트/다크)가 바뀌면 새 색으로 다시 만든다
    new MutationObserver(() => requestAnimationFrame(buildPieces)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  // 3) 히어로: 스크롤하는 동안 화면에 고정(sticky)되어 장면이 바뀜
  const hero = $(".hero");
  let pin = null, cue = null;
  if (hero) {
    pin = document.createElement("div");
    pin.className = "hero-pin fx-hero";
    while (hero.firstChild) pin.appendChild(hero.firstChild);
    cue = document.createElement("div");
    cue.className = "hero-cue"; cue.innerHTML = "<span>SCROLL</span><i></i>";
    pin.appendChild(cue);
    hero.appendChild(pin);
    hero.classList.add("fx-hero-wrap");
    const last = $$(".ch", h1).pop();
    if (last) last.addEventListener("animationend", () => h1.classList.add("ready"));
  }

  // 4) 마퀴(흐르는 큰 글자) — 스크롤 속도에 따라 빨라짐
  const about = $("#about");


  // 5) 스크롤 등장 (순서대로 떠오름)
  const sel = "section > h2, .sub, .about-text, .studio-stats li, .grid > .card, .steps li, .chips > *, .skill-desc li, .timeline .row, .contact-list li, #viewer, #mail";
  // 화면에 들어올 때마다 다시 재생(나가면 초기화) — 한 번만 하지 않고 반복
  // 들어올 때(12% 이상 보임) 재생, 완전히 벗어났을 때만 초기화 — 경계에서 깜빡이지 않게 간격(히스테리시스)을 둠
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio >= .12) e.target.classList.add("in");
    else if (!e.isIntersecting) e.target.classList.remove("in");
  }), { threshold: [0, .12], rootMargin: "0px 0px -6% 0px" });
  $$(sel).forEach(el => {
    const sibs = el.parentElement ? [...el.parentElement.children] : [];
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 8) * 60 + "ms");
    el.classList.add("rv");
    io.observe(el);
  });

  // 6) 숫자 카운트업 (66+ → 0부터 올라감)
  const cio = new IntersectionObserver(es => es.forEach(e => {
    const el = e.target;
    if (el.dataset.orig === undefined) el.dataset.orig = el.textContent;
    const t = el.dataset.orig;
    el._run = (el._run || 0) + 1; const run = el._run;      // 이전 카운트 취소
    if (!e.isIntersecting) { el.textContent = t; return; }  // 나가면 원래 값으로(다음에 다시 0부터)
    const mt = t.match(/\d[\d,]*\.?\d*/);
    if (!mt) return;
    const raw = mt[0], dec = (raw.split(".")[1] || "").length, to = parseFloat(raw.replace(/,/g, ""));
    const comma = raw.includes(","), t0 = performance.now();
    (function step(now) {
      if (el._run !== run) return;
      const p = Math.min(1, (now - t0) / 1400), v = to * (1 - Math.pow(1 - p, 3));
      let s2 = v.toFixed(dec);
      if (comma) s2 = Number(s2).toLocaleString("en-US", { minimumFractionDigits: dec });
      el.textContent = t.replace(raw, s2);
      if (p < 1) requestAnimationFrame(step); else el.textContent = t;
    })(t0);
  }), { threshold: .6 });
  $$(".studio-stats b").forEach(b => cio.observe(b));

  // ===== 스크롤 연동 효과 =====
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const vh = () => window.__vh || innerHeight;
  const enter = el => { const r = el.getBoundingClientRect(); return clamp((vh() - r.top) / (vh() * .6)); };

  const viewer = $("#viewer");
  const par = [].map((el, i) => ({ el, k: ((i % 3) - 1) * 14 }));
  const focusItems = $$(".steps li, .timeline .row");
  const secs = ["about", "works", "design", "method", "skills", "career", "contact"].map(id => $("#" + id)).filter(Boolean);
  const links = $$(".nav nav a");
  const marq = $(".mq-track");

  let ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY;
    if (hero) {
      // 반대 방향: 흩어지고 큰 상태에서 시작 → 스크롤할수록 모여서 제자리로
      const total = Math.max(1, hero.offsetHeight - vh());
      const tp = document.documentElement.classList.contains("inapp") ? 1 : clamp(y / total);   // 인앱 브라우저만 고정·스크롤 연동 없이 완성된 상태로
      // 스크롤 값을 바로 쓰지 않고 한 박자 늦게 부드럽게 따라가게 함(끊김 없이 이어지는 느낌)
      if (hero._sp === undefined || tp === 1 && document.documentElement.classList.contains("inapp")) hero._sp = tp;
      hero._sp += (tp - hero._sp) * .1;
      if (Math.abs(tp - hero._sp) < .0006) hero._sp = tp; else req();
      const p = hero._sp;
      const a1 = clamp(p / .62);                        // 글자가 모이는 정도(구간을 길게)
      const a2 = clamp((p - .35) / .4);                  // 나머지 문구가 나타나는 정도
      const eb = $(".eyebrow", pin), ld = $(".lead", pin), ct = $(".cta", pin);
      [eb, ld, ct].forEach((el, i) => { if (el) { const q = clamp(a2 * 1.4 - i * .2); el.style.opacity = q; el.style.transform = `translate3d(0,${(1 - q) * 40}px,0)`; } });
      const big = innerWidth < 700 ? .18 : .32;   // 처음부터 이름·직무가 읽히도록 시작 크기를 줄임
      h1.style.transform = `scale(${1 + (1 - p) * big})`;
      h1.style.letterSpacing = `${-.04 + (1 - p) * .07}em`;
      const conv = clamp(a1 / .85), k = .5 * Math.pow(1 - conv, 2), mix = clamp((a1 - .88) / .07);      // mix: 자모 → 완성 글자로 바뀌는 정도
      const scatter = (c, i, o) => {
        const dir = i % 2 ? 1 : -1;
        c.style.transform = k ? `translate3d(${dir * k * (24 + (i % 4) * 16)}px,${k * (70 + (i % 5) * 40) * (i % 3 ? 1 : -1)}px,0) rotate(${dir * k * 28}deg)` : "";
        c.style.opacity = o;
        c.style.filter = k > .02 ? `blur(${k * 2}px)` : "";
      };
      $$(".ch", h1).forEach((c, i) => scatter(c, i, .55 + .45 * conv));
      $$(".jm", h1).forEach((c, i) => scatter(c, i * 7 + 3, .6 + .4 * conv));
      pin.style.setProperty("--gs", 3.6 - p * 2.6);
      pin.style.setProperty("--go", 1 - p * .3);
      if (cue) cue.style.opacity = 1 - clamp(p * 6);
    }
    if (marq) {
      const w = marq.scrollWidth / 4;
      marq.style.transform = `translate3d(${-((y * .9) % w)}px,0,0)`;
    }
    if (viewer) { const p = enter(viewer); viewer.style.transform = `scale(${.9 + p * .1})`; viewer.style.transformOrigin = "50% 0"; }
    par.forEach(({ el, k }) => { const r = el.getBoundingClientRect(); const c = (r.top + r.height / 2 - vh() / 2) / vh(); el.style.setProperty("--py", Math.max(-26, Math.min(26, c * k * -2)) + "px"); });
    focusItems.forEach(el => { const r = el.getBoundingClientRect(); el.classList.toggle("focus", Math.abs(r.top + r.height / 2 - vh() * .55) < vh() * .22); });
    let cur = "";
    secs.forEach(s2 => { if (s2.getBoundingClientRect().top < vh() * .4) cur = s2.id; });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }
  window.__fxFrame = frame;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();
})();
