/* 스크롤 효과 (마우스 효과 없음): 진행 바 · 히어로 · 마퀴 · 등장 · 카운트업 · 제목 슬라이드 · 항목 강조 · 스크롤 스파이 */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (reduce) return;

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
  const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
  const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
  const h1 = $("#hero-title");
  if (h1) {
    let n = 0;
    const split = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        [...c.textContent].forEach(ch => {
          const s = document.createElement("span"), code = ch.charCodeAt(0) - 0xAC00;
          if (code >= 0 && code <= 11171) {          // 한글 음절 → 같은 글꼴의 조각(초성·중성·종성)으로 분해
            const jung = Math.floor((code % 588) / 28), f2 = code % 28 > 0;
            const vert = [0, 1, 2, 3, 4, 5, 6, 7, 20].includes(jung), horiz = [8, 12, 13, 17, 18].includes(jung);
            const R = (a, b, c, d) => `polygon(${a}% ${b}%,${c}% ${b}%,${c}% ${d}%,${a}% ${d}%)`;
            let clips;
            if (vert) clips = f2 ? [R(0, 0, 52, 58), R(52, 0, 100, 58), R(0, 58, 100, 100)] : [R(0, 0, 52, 100), R(52, 0, 100, 100)];
            else if (horiz) clips = f2 ? [R(0, 0, 100, 40), R(0, 40, 100, 66), R(0, 66, 100, 100)] : [R(0, 0, 100, 52), R(0, 52, 100, 100)];
            else {
              const y = f2 ? 34 : 48, e = f2 ? 62 : 100;
              clips = [R(0, 0, 48, y), `polygon(48% 0,100% 0,100% ${e}%,0 ${e}%,0 ${y}%,48% ${y}%)`];
              if (f2) clips.push(R(0, 62, 100, 100));
            }
            s.className = "syl";
            s.innerHTML = `<span class="real">${ch}</span>` + clips.map(cp => `<span class="jm" style="clip-path:${cp}">${ch}</span>`).join("");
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
  if (about) {
    const words = ["WEB DESIGN", "PUBLISHING", "RESPONSIVE", "UI / UX", "MAINTENANCE", "BRANDING"];
    const row = words.map(w => `<span>${w}</span><i>✦</i>`).join("");
    const m = document.createElement("div");
    m.className = "fx-marquee"; m.setAttribute("aria-hidden", "true");
    m.innerHTML = `<div class="mq-track">${row}${row}${row}${row}</div>`;
    about.before(m);
  }

  // 5) 스크롤 등장 (순서대로 떠오름)
  const sel = "section > h2, .sub, .about-text, .studio-stats li, .grid > .card, .steps li, .chips > *, .skill-desc li, .timeline .row, .contact-list li, #viewer, #mail";
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); io.unobserve(e.target);
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(sel).forEach(el => {
    const sibs = el.parentElement ? [...el.parentElement.children] : [];
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 8) * 60 + "ms");
    el.classList.add("rv");
    io.observe(el);
  });

  // 6) 숫자 카운트업 (66+ → 0부터 올라감)
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, t = el.textContent, mt = t.match(/\d[\d,]*\.?\d*/);
    if (!mt) return;
    const raw = mt[0], dec = (raw.split(".")[1] || "").length, to = parseFloat(raw.replace(/,/g, ""));
    const comma = raw.includes(","), t0 = performance.now();
    (function step(now) {
      const p = Math.min(1, (now - t0) / 1400), v = to * (1 - Math.pow(1 - p, 3));
      let s = v.toFixed(dec);
      if (comma) s = Number(s).toLocaleString("en-US", { minimumFractionDigits: dec });
      el.textContent = t.replace(raw, s);
      if (p < 1) requestAnimationFrame(step); else el.textContent = t;
    })(t0);
  }), { threshold: .6 });
  $$(".studio-stats b").forEach(b => cio.observe(b));

  // ===== 스크롤 연동 효과 =====
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const vh = () => innerHeight;
  const enter = el => { const r = el.getBoundingClientRect(); return clamp((vh() - r.top) / (vh() * .6)); };

  const viewer = $("#viewer");
  const par = $$(".studio-stats li, .grid > .card, .steps li").map((el, i) => ({ el, k: ((i % 3) - 1) * 14 }));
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
      const p = clamp(y / total);
      const a1 = clamp(p / .6);                         // 글자가 모이는 정도
      const a2 = clamp((p - .5) / .5);                  // 나머지 문구가 나타나는 정도
      const eb = $(".eyebrow", pin), ld = $(".lead", pin), ct = $(".cta", pin);
      [eb, ld, ct].forEach((el, i) => { if (el) { const q = clamp(a2 * 1.4 - i * .2); el.style.opacity = q; el.style.transform = `translate3d(0,${(1 - q) * 40}px,0)`; } });
      const big = innerWidth < 700 ? .3 : .55;
      h1.style.transform = `scale(${1 + (1 - p) * big})`;
      h1.style.letterSpacing = `${-.04 + (1 - p) * .07}em`;
      const conv = clamp(a1 / .85), k = Math.pow(1 - conv, 2), mix = clamp((a1 - .88) / .07);      // mix: 자모 → 완성 글자로 바뀌는 정도
      const scatter = (c, i, o) => {
        const dir = i % 2 ? 1 : -1;
        c.style.transform = k ? `translate3d(${dir * k * (24 + (i % 4) * 16)}px,${k * (70 + (i % 5) * 40) * (i % 3 ? 1 : -1)}px,0) rotate(${dir * k * 28}deg)` : "";
        c.style.opacity = o;
        c.style.filter = k > .02 ? `blur(${k * 3}px)` : "";
      };
      $$(".ch", h1).forEach((c, i) => scatter(c, i, .3 + .7 * conv));
      $$(".jm", h1).forEach((c, i) => scatter(c, i * 7 + 3, .35 + .65 * conv));
      pin.style.setProperty("--gs", 3.6 - p * 2.6);
      pin.style.setProperty("--go", 1 - p * .3);
      if (cue) cue.style.opacity = 1 - clamp(p * 6);
    }
    if (marq) {
      const w = marq.scrollWidth / 4;
      marq.style.transform = `translate3d(${-((y * .9) % w)}px,0,0)`;
    }
    if (viewer) { const p = enter(viewer); viewer.style.transform = `scale(${.9 + p * .1})`; viewer.style.transformOrigin = "50% 0"; }
    par.forEach(({ el, k }) => { const r = el.getBoundingClientRect(); const c = (r.top + r.height / 2 - vh() / 2) / vh(); el.style.setProperty("--py", (c * k * -2) + "px"); });
    focusItems.forEach(el => { const r = el.getBoundingClientRect(); el.classList.toggle("focus", Math.abs(r.top + r.height / 2 - vh() * .55) < vh() * .22); });
    let cur = "";
    secs.forEach(s2 => { if (s2.getBoundingClientRect().top < vh() * .4) cur = s2.id; });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();
})();
