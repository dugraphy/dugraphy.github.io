/* 인터랙션 효과: 스크롤 등장 · 히어로 글자 · 마퀴 · 숫자 카운트 · 카드 틸트 · 커서 링 · 마그넷 버튼 */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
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

  // 3) 히어로 배경: 마우스를 따라오는 빛 (터치 기기는 천천히 떠다님)
  const hero = $(".hero");
  if (hero) {
    hero.classList.add("fx-hero");
    if (fine) hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
      hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    else hero.classList.add("drift");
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
    const track = m.firstChild;
    let x = 0, last = scrollY, boost = 0;
    (function tick() {
      boost += (Math.min(Math.abs(scrollY - last), 60) - boost) * .1; last = scrollY;
      x -= 0.6 + boost * .25;
      const w = track.scrollWidth / 4;
      if (-x >= w) x += w;
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(tick);
    })();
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

  if (!fine) return;

  // 7) 카드 3D 틸트 + 빛 반사
  const tiltSel = ".studio-stats li, .grid > .card, .thumbs .thumb";
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(tiltSel);
    $$(".tilting").forEach(o => { if (o !== el) { o.classList.remove("tilting"); o.style.transform = ""; } });
    if (!el) return;
    const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.classList.add("tilting");
    el.style.setProperty("--gx", px * 100 + "%"); el.style.setProperty("--gy", py * 100 + "%");
    el.style.transform = `perspective(700px) rotateX(${(.5 - py) * 8}deg) rotateY(${(px - .5) * 10}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener("pointerleave", () => $$(".tilting").forEach(o => { o.classList.remove("tilting"); o.style.transform = ""; }));

  // 8) 커서 링
  const ring = document.createElement("div");
  ring.className = "fx-ring";
  document.body.appendChild(ring);
  let tx = -100, ty = -100, rx = -100, ry = -100;
  document.addEventListener("pointermove", e => {
    tx = e.clientX; ty = e.clientY;
    ring.classList.toggle("hot", !!e.target.closest("a,button,.thumb,[role=button]"));
    ring.classList.add("on");
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => ring.classList.remove("on"));
  (function loop() {
    rx += (tx - rx) * .2; ry += (ty - ry) * .2;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  })();

  // 9) 마그넷 버튼
  $$(".btn").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
})();
