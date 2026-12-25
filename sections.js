/* 섹션별 인터랙션 (마우스 올림 효과 없이, 스크롤·클릭 기반)
   소개: 스크롤하면 문장이 한 단어씩 진해짐 / 작업 방식: 클릭하면 펼쳐지는 서비스 목록 + 스크롤 따라 켜지는 진행 과정
   기술: 기술을 클릭하면 설명 패널이 바뀜 / 경력: 스크롤하면 세로선이 그려짐 / 연락: 클릭하면 복사 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ----- 소개: 단어별로 진해지는 문장 -----
  const about = $("#about-text");
  let words = [];
  if (about && !reduce) {
    const parts = about.textContent.split(/(\s+)/);
    about.innerHTML = parts.map(p => /^\s+$/.test(p) ? p : `<span class="w">${p}</span>`).join("");
    words = $$(".w", about);
    about.classList.add("scrub");
  }

  // ----- 작업 방식: 서비스 아코디언 -----
  const svc = $("#studio-services");
  if (svc) {
    svc.classList.add("acc");
    const items = $$(".card", svc);
    items.forEach(c => c.setAttribute("role", "button"));
    items.forEach(c => c.setAttribute("tabindex", "0"));
    if (items[0]) items[0].classList.add("open");
    const toggle = c => {
      const was = c.classList.contains("open");
      items.forEach(o => o.classList.remove("open"));
      if (!was) c.classList.add("open");
    };
    svc.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) toggle(c); });
    svc.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const c = e.target.closest(".card"); if (c) { e.preventDefault(); toggle(c); }
    });
  }

  // ----- 기술: 클릭하면 설명이 바뀌는 패널 -----
  const list = $("#skill-list"), descList = $("#skill-desc");
  if (list && descList) {
    const rows = $$("li", descList).map(li => [$("b", li).textContent, li.textContent.replace($("b", li).textContent, "")]);
    const extra = {
      "Web Design": "기획 의도에 맞춘 화면 구성과 시각 디자인",
      "반응형 웹": "PC · 태블릿 · 모바일 어디서든 같은 완성도로",
      "SEO": "검색에 잘 노출되도록 구조 · 메타 · 속도 최적화"
    };
    const find = name => {
      const n = name.toLowerCase();
      const hit = rows.find(([k]) => n.includes(k.toLowerCase())) || (n === "jquery" ? rows.find(([k]) => k === "JavaScript") : null);
      return hit ? hit[1] : (extra[name] || "");
    };
    const chips = $$("span", list);
    chips.forEach(c => { c.setAttribute("role", "button"); c.setAttribute("tabindex", "0"); });
    const panel = document.createElement("div");
    panel.className = "skill-panel";
    panel.setAttribute("aria-live", "polite");
    list.after(panel);
    descList.hidden = true;
    const pick = c => {
      chips.forEach(o => o.classList.toggle("on", o === c));
      const name = c.textContent;
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
      panel.innerHTML = `<small>[ ${String(chips.indexOf(c) + 1).padStart(2, "0")} / ${String(chips.length).padStart(2, "0")} ]</small><strong>${name}</strong><p>${find(name)}</p>`;
    };
    list.addEventListener("click", e => { const c = e.target.closest("span"); if (c) pick(c); });
    list.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const c = e.target.closest("span"); if (c) { e.preventDefault(); pick(c); }
    });
    pick(chips[0]);
  }

  // ----- 연락: 클릭하면 복사 -----
  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  let tt;
  const say = msg => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 1800); };
  $$("#contact-list li").forEach(li => {
    const a = $("a", li), label = $("span", li).textContent;
    const val = a ? a.textContent : li.textContent.replace(label, "").trim();
    if (!/전화|이메일|카카오/.test(label)) return;
    const b = document.createElement("button");
    b.className = "cp"; b.type = "button"; b.textContent = "복사";
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(val); }
      catch { const t = document.createElement("textarea"); t.value = val; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
      b.textContent = "복사됨"; setTimeout(() => (b.textContent = "복사"), 1500);
      say(`${label} 복사했어요 · ${val}`);
    });
    li.appendChild(b);
  });


  // ----- 코드 에디터: 실제 작업물(타이어 온 메인 히어로)의 HTML · CSS · JS를 치고, ▶ 실행을 누르면 결과 화면이 영상처럼 재생됨 -----
  const FILES = {
    html: `<h1 class="th-heading" id="th-heading">
  사이즈 하나로 찾는 타이어,<br>
  가까운 <span class="accent">타이어 온</span>에서 믿고 빠르게
</h1>
<div class="th-tabs">
  <span class="th-tab active" data-tab="size">사이즈로 찾고 있어요</span>
  <span class="th-tab-sep"></span>
  <span class="th-tab" data-tab="brand">브랜드로 찾고 있어요</span>
</div>`,
    css: `.th-hero { min-height: 640px; padding: 80px 40px; }
.th-heading { font-size: 40px; font-weight: 800; line-height: 1.35; }
.th-heading .accent { color: #f5c11c; }
.th-card { border-radius: 10px; padding: 32px 30px 36px; }
.th-tab { color: #9aa0a8; font-weight: 600; padding-bottom: 6px; }
.th-tab.active { color: #2e5cb1; font-weight: 800;
  border-bottom-color: #2e5cb1; }`,
    js: `tabs.forEach(function(tab){
  tab.addEventListener('click', function(){
    var key = tab.getAttribute('data-tab');
    tabs.forEach(function(t){ t.classList.remove('active'); });
    tab.classList.add('active');
    panels[key].classList.add('active');
    heroHeading.innerHTML = HERO_COPY[key].heading;
  });
});`
  };
  const NAMES = { html: "index.html", css: "style.css", js: "script.js" };
  const tk = document.createElement("div");
  tk.className = "term-wrap";
  tk.innerHTML = `<div class="ide">
    <div class="ide-bar"><i></i><i></i><i></i>
      <div class="ide-tabs">${Object.keys(NAMES).map(k => `<button type="button" data-f="${k}">${NAMES[k]}</button>`).join("")}</div>
      <button type="button" class="ide-run" disabled>▶ 실행</button></div>
    <div class="ide-body"><pre class="ide-code" aria-label="타이어 온 메인 히어로 코드"></pre>
      <div class="ide-out" aria-hidden="true"><img src="img/dg/tireon.jpg" alt="타이어 온 메인 화면">
        <div class="ide-ctl"><span class="ide-prog"><b></b></span><a href="https://tireon.co.kr/" target="_blank" rel="noopener">tireon.co.kr ↗</a><button type="button" class="ide-back">↺ 코드 보기</button></div></div></div></div>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.before(tk); };
  setTimeout(place, 0);

  const ide = $(".ide", tk), pre = $(".ide-code", tk), run = $(".ide-run", tk);
  const tabBtns = $$(".ide-tabs button", tk);
  const hl = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/(&lt;\/?[a-z0-9]+)/g, '<b class="k">$1</b>')
    .replace(/(&quot;|"[^"]*"|'[^']*')/g, '<span class="s">$1</span>')
    .replace(/^(\.[\w\-. ]+)(?= \{)/gm, '<b class="k">$1</b>')
    .replace(/\b(function|var|return)\b/g, '<b class="k">$1</b>');
  const show = f => { tabBtns.forEach(b => b.classList.toggle("on", b.dataset.f === f)); };
  const paint = (f, n, caret) => { pre.innerHTML = hl(FILES[f].slice(0, n)) + (caret ? '<span class="caret"></span>' : ""); };
  let timer = null, started = false, done = false;
  function typeAll() {
    if (started) return; started = true;
    const order = ["html", "css", "js"]; let fi = 0, n = 0;
    show(order[0]);
    const step = () => {
      const f = order[fi]; n += 2;
      if (n < FILES[f].length) { paint(f, n, true); return; }
      paint(f, FILES[f].length, true); clearInterval(timer);
      setTimeout(() => {
        fi++;
        if (fi >= order.length) { finish(); return; }
        n = 0; show(order[fi]); timer = setInterval(step, 24);
      }, 700);
    };
    timer = setInterval(step, 24);
  }
  function finish() { done = true; run.disabled = false; run.classList.add("ready"); }
  // 탭을 직접 눌러도 해당 파일 전체를 볼 수 있음
  tabBtns.forEach(b => b.addEventListener("click", () => {
    clearInterval(timer); started = true; show(b.dataset.f); paint(b.dataset.f, FILES[b.dataset.f].length, false); if (!done) finish();
  }));
  if (reduce) { started = true; show("html"); paint("html", FILES.html.length, false); finish(); }
  else new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); setTimeout(typeAll, 400); } }, { threshold: .4 }).observe(tk);

  // 실행: 결과 화면이 영상처럼 열리고(와이프) 천천히 움직이며 재생 막대가 참
  run.addEventListener("click", () => {
    if (run.disabled) return;
    ide.classList.remove("play"); void ide.offsetWidth; ide.classList.add("play");
    $(".ide-out", tk).setAttribute("aria-hidden", "false");
  });
  $(".ide-back", tk).addEventListener("click", () => { ide.classList.remove("play"); $(".ide-out", tk).setAttribute("aria-hidden", "true"); });

  // ----- 스크롤 연동 -----
  const timeline = $("#timeline"), steps = $$("#studio-process li");
  const stepsBox = $("#studio-process");
  let ticking = false;
  function frame() {
    ticking = false;
    const vh = innerHeight;
    // 소개 문장: 화면 아래→중앙을 지나는 동안 단어가 차례로 진해짐
    if (words.length) {
      const r = about.getBoundingClientRect();
      const p = clamp((vh * .85 - r.top) / (vh * .55 + r.height * .6));
      const n = words.length * p;
      words.forEach((w, i) => w.classList.toggle("lit", i < n));
    }
    // 경력: 세로선이 스크롤만큼 그려짐
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty("--prog", clamp((vh * .6 - r.top) / r.height).toFixed(3));
    }
    // 진행 과정: 선이 그려지며 지나간 단계는 켜짐
    if (stepsBox) {
      const r = stepsBox.getBoundingClientRect();
      stepsBox.style.setProperty("--prog", clamp((vh * .6 - r.top) / r.height).toFixed(3));
      steps.forEach(li => { li.classList.toggle("passed", li.getBoundingClientRect().top < vh * .6); });
    }
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();
})();
