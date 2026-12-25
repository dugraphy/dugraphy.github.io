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
  const h1 = $("#hero-title");
  if (h1) {
    let n = 0;
    const split = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        [...c.textContent].forEach(ch => {
          const s = document.createElement("span");
          s.className = "ch"; s.textContent = ch; s.style.setProperty("--i", n++);
          f.appendChild(s);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== "BR") split(c);
    });
    split(h1);
    h1.classList.add("split");
  }

  // 3) 히어로 배경 빛 (스크롤에 따라 위치 이동)
  const hero = $(".hero");
  if (hero) {
    hero.classList.add("fx-hero");
    hero.classList.add("drift");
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
  const sel = "section > h2, .sub, .about-text, .studio-stats li, .grid > .card, .thumbs .thumb, .dgrid button, .steps li, .chips > *, .skill-desc li, .timeline .row, .contact-list li, #viewer, #mail";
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

  const heads = $$("section > h2");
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
      const p = clamp(y / (vh() * .8));
      const inner = [$(".hero .eyebrow"), h1, $(".hero .lead"), $(".hero .cta")];
      inner.forEach((el, i) => { if (el) { el.style.transform = `translate3d(0,${-p * (50 + i * 16)}px,0) scale(${1 - p * .06})`; el.style.opacity = 1 - p * 1.05; } });
      hero.style.setProperty("--py", y * .35 + "px");
    }
    if (marq) {
      const w = marq.scrollWidth / 4;
      marq.style.transform = `translate3d(${-((y * .9) % w)}px,0,0)`;
    }
    heads.forEach(h => { const p = enter(h); h.style.transform = `translate3d(${(1 - p) * -70}px,0,0)`; });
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
