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


  // ----- 코드 에디터: 실제 작업물(타이어 온 메인 히어로) 원본 코드를 치고 → 자동 실행 → 결과 화면이 영상처럼 재생 (반복) -----
  const FILES = {"html": "<div class=\"th-hero-inner\">\n  <h1 class=\"th-heading\" id=\"th-heading\">\n    사이즈 하나로 찾는 타이어,<br>가까운 <span class=\"accent\">타이어 온</span>에서 믿고 빠르게\n  </h1>\n  <p class=\"th-sub\" id=\"th-sub\">\n    단면폭·편평비·휠인치만 입력하면<br>딱 맞는 타이어를 바로 확인할 수 있어요.\n  </p>\n  <div class=\"th-card\">\n    <div class=\"th-tabs\">\n      <span class=\"th-tab active\" data-tab=\"size\">사이즈로 찾고 있어요</span>\n      <span class=\"th-tab-sep\"></span>\n      <span class=\"th-tab\" data-tab=\"brand\">브랜드로 찾고 있어요</span>\n    </div>", "css": ".th-hero {\n  position: relative;\n  width: 100%;\n  min-height: 640px;\n  background-image: url('…');\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  padding: 80px 40px 80px;\n  box-sizing: border-box;\n  font-family: inherit;\n}\n.th-hero::before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 100%;\n  background: linear-gradient(180deg, rgba(255,255,255,.9) 0%, rgba(255,255,255,.55) 70%, rgba(255,255,255,.2) 100%);\n  pointer-events: none;\n  z-index: 0;\n}\n.th-hero * {\n  box-sizing: border-box;\n}\n.th-hero .th-hero-inner {\n  max-width: 1280px;\n  margin: 0 auto;\n  position: relative;\n}\n.th-hero .th-hero-inner .th-heading {\n  color: #242424;\n  font-size: 40px;\n  font-weight: 800;\n  line-height: 1.35;\n  margin: 0 0 20px;\n}\n.th-hero .th-hero-inner .th-heading .accent {\n  color: #f5c11c;\n}\n.th-hero .th-hero-inner .th-sub {\n  color: #242424;\n  font-size: 18px;\n  font-weight: 400;\n  line-height: 1.8;\n  max-width: 420px;\n  margin: 0;\n}\n.th-hero .th-hero-inner .th-card {\n  background: #ffffff;\n  border-radius: 10px;\n  box-shadow: 0 20px 50px rgba(0,0,0,.35);\n  max-width: 1280px;\n  margin: 60px auto 0;\n  padding: 32px 30px 36px;\n  position: relative;\n}\n.th-hero .th-hero-inner .th-card .th-tabs {\n  display: flex;\n  align-items: normal;\n  gap: 14px;\n  margin-bottom: 22px;\n  font-size: 15px;\n}\n.th-hero .th-hero-inner .th-card .th-tabs .th-tab {\n  cursor: pointer;\n  color: #9aa0a8;\n  font-weight: 600;\n  padding-bottom: 6px;\n  border-bottom: 2px solid transparent;\n}\n.th-hero .th-hero-inner .th-card .th-tabs .th-tab:hover {\n  color: #2e5cb1;\n}\n.th-hero .th-hero-inner .th-card .th-tabs .th-tab.active {\n  color: #2e5cb1;\n  font-weight: 800;\n  border-bottom-color: #2e5cb1;\n}\n.th-hero .th-hero-inner .th-card .th-tabs .th-tab-sep {\n  display: block;\n  width: 1px;\n  height: 24px;\n  background-color: #2e5cb1;\n}", "js": "var heroHeading = document.getElementById('th-heading');\nvar heroSub = document.getElementById('th-sub');\n\n// 탭 전환\nvar tabs = document.querySelectorAll('.th-hero .th-tab');\nvar panels = {\n  size: document.getElementById('th-panel-size'),\n  brand: document.getElementById('th-panel-brand')\n};\ntabs.forEach(function(tab){\n  tab.addEventListener('click', function(){\n    var key = tab.getAttribute('data-tab');\n\n    tabs.forEach(function(t){ t.classList.remove('active'); });\n    Object.keys(panels).forEach(function(k){ panels[k].classList.remove('active'); });\n    tab.classList.add('active');\n    panels[key].classList.add('active');\n\n    var copy = HERO_COPY[key];\n    if(copy){\n      heroHeading.innerHTML = copy.heading;\n      heroSub.innerHTML = copy.sub;\n    }\n  });\n});"};
  const NAMES = { html: "index.html", css: "style.css", js: "script.js" };
  const tk = document.createElement("div");
  tk.className = "term-wrap";
  tk.innerHTML = `<div class="ide">
    <div class="ide-bar"><i></i><i></i><i></i>
      <div class="ide-tabs">${Object.keys(NAMES).map(k => `<span data-f="${k}">${NAMES[k]}</span>`).join("")}</div>
      <span class="ide-run">▶ 실행</span></div>
    <div class="ide-body"><pre class="ide-code" aria-label="타이어 온 메인 히어로 원본 코드 (HTML, CSS, JS)"></pre>
      <div class="ide-out" aria-hidden="true"><img src="img/dg/tireon.jpg" alt="타이어 온 메인 화면"><iframe class="ide-frame" title="타이어 온 메인 화면" tabindex="-1" loading="lazy"></iframe>
        <div class="ide-ctl"><a href="https://tireon.co.kr/" target="_blank" rel="noopener">tireon.co.kr ↗</a></div></div></div></div>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.before(tk); };
  setTimeout(place, 0);

  const ide = $(".ide", tk), pre = $(".ide-code", tk), run = $(".ide-run", tk);
  const tabEls = $$(".ide-tabs span", tk);
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // 한 번에 토큰을 나눠 색을 입힘 (태그/선택자/키워드는 굵게, 문자열·주석은 회색)
  const TOK = /(<\/?[a-zA-Z0-9]+)|("[^"\n]*"?|'[^'\n]*'?)|(\/\/[^\n]*)|(^[ \t]*\.[^{\n]*(?=\{))|\b(function|var|return|if)\b/gm;
  const hl = s => {
    let out = "", last = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(s))) {
      out += esc(s.slice(last, m.index));
      const cls = m[2] || m[3] ? "s" : "k";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
      if (m[0].length === 0) TOK.lastIndex++;
    }
    return out + esc(s.slice(last));
  };
  const show = f => tabEls.forEach(b => b.classList.toggle("on", b.dataset.f === f));
  const paint = (f, n, caret) => {
    pre.innerHTML = hl(FILES[f].slice(0, n)) + (caret ? '<span class="caret"></span>' : "");
    pre.scrollTop = pre.scrollHeight;
  };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // 결과 화면은 실제 사이트를 선명하게 그려 보여줌 (1440px 화면을 상자 크기에 맞춰 축소, 클릭 불가)
  const out = $(".ide-out", tk), ifr = $(".ide-frame", tk);
  const FW = 1440;
  const fit = () => {
    const k = out.clientWidth / FW;
    ifr.style.width = (FW + 24) + "px"; ifr.style.height = (out.clientHeight / k) + "px";
    ifr.style.transform = `scale(${k})`;
  };
  new ResizeObserver(fit).observe(out);
  ifr.addEventListener("load", () => ifr.classList.add("ld"));

  async function cycle() {
    if (!ifr.src) ifr.src = "https://tireon.co.kr/";
    ide.classList.remove("play"); run.classList.remove("ready", "pressed");
    $(".ide-out", tk).setAttribute("aria-hidden", "true");
    for (const f of ["html", "css", "js"]) {
      show(f);
      const len = FILES[f].length;
      for (let n = 0; n < len; n += 7) { paint(f, n, true); await sleep(22); }
      paint(f, len, true);
      await sleep(900);
    }
    run.classList.add("ready"); await sleep(900);      // 실행 버튼이 켜지고
    run.classList.add("pressed"); await sleep(350);   // 눌리고
    ide.classList.add("play");                          // 결과 화면 재생
    $(".ide-out", tk).setAttribute("aria-hidden", "false");
    await sleep(6000);
    ide.classList.remove("play"); await sleep(900);
    cycle();
  }
  if (reduce) { show("html"); paint("html", FILES.html.length, false); }
  else new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); setTimeout(cycle, 400); } }, { threshold: .4 }).observe(tk);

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
