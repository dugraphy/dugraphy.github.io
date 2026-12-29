/* 섹션별 인터랙션 (마우스 올림 효과 없이, 스크롤·클릭 기반)
   소개: 스크롤하면 문장이 한 단어씩 진해짐 / 작업 방식: 클릭하면 펼쳐지는 서비스 목록 + 스크롤 따라 켜지는 진행 과정
   기술: 기술을 클릭하면 설명 패널이 바뀜 / 경력: 스크롤하면 세로선이 그려짐 / 연락: 클릭하면 복사 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // 카톡·인스타 등 인앱 브라우저는 스크롤할 때 위아래 바가 접혔다 펴지며 innerHeight가 계속 변함
  // → 터치 기기에서는 가로 폭이 바뀔 때(회전)만 화면 높이를 갱신해 레이아웃이 흔들리지 않게 고정
  const coarse = matchMedia("(pointer:coarse)").matches;
  // 카톡·인스타·네이버 등 인앱 브라우저는 스크롤 중 상·하단 바가 변해 고정(sticky) 연출이 흔들림 → 이 연출만 끔
  const inapp = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|everytimeApp/i.test(navigator.userAgent);
  // 히어로 연출은 모든 기기에서 유지. 인앱 브라우저에서 흔들리면 URL에 ?static 을 붙이면 연출을 끈 상태로 볼 수 있음
  if (/[?&]static\b/.test(location.search)) document.documentElement.classList.add("inapp");
  let lastW = innerWidth;
  const setVH = () => { window.__vh = innerHeight; document.documentElement.style.setProperty("--hvh", innerHeight + "px"); };
  setVH();
  addEventListener("resize", () => { if (!coarse || innerWidth !== lastW) { lastW = innerWidth; setVH(); } });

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
    // 도구마다: 한 줄 요약 + 실제로 쓰는 방식 3가지
    const SK = {
      "Adobe Photoshop": ["이미지 보정 및 누끼 작업", ["웹 이미지 · 배너 · 상세페이지 시안 제작", "제품 사진 보정, 누끼 및 합성", "포스터 · 카드뉴스 등 홍보물 디자인"]],
      "Adobe Illustrator": ["브랜드 로고, 기업 IR/PR", ["벡터 기반 로고 · 아이콘 · 일러스트 제작", "기업 소개서(IR/PR) 등 인쇄물 디자인", "해상도에 상관없이 깨지지 않는 그래픽 파일 제작"]],
      "Figma": ["웹 UI 디자인 시안 제작", ["PC · 모바일 화면별 레이아웃 시안 설계", "컬러 · 폰트 · 버튼 등 디자인 기준 정리", "시안을 바탕으로 바로 퍼블리싱 진행"]],
      "HTML5": ["레이아웃 구성 및 위치 선정", ["의미에 맞는 태그로 구조를 설계하는 시맨틱 마크업", "웹 표준과 접근성을 고려한 코딩", "검색엔진이 읽기 쉬운 문서 구조 구성"]],
      "CSS3": ["웹사이트 내 수정 및 디자인 구현", ["Flex · Grid 기반의 안정적인 레이아웃", "미디어쿼리로 화면 크기별 디자인 대응", "호버 · 전환 · 애니메이션으로 사용성 향상"]],
      "JavaScript": ["동작, 슬라이드쇼 등 다양한 인터랙션 구현", ["슬라이더 · 탭 · 팝업 등 화면 인터랙션 구현", "스크롤에 반응하는 효과 구현", "폼 입력 확인 등 사용자 동작 처리"]],
      "jQuery": ["기존 사이트 유지보수와 빠른 기능 구현", ["운영 중인 사이트의 스크립트 수정 및 유지보수", "슬라이드 · 메뉴 등 플러그인 연동", "간단한 동작을 빠르게 구현"]],
      "반응형 웹": ["PC · 태블릿 · 모바일 어디서든 같은 완성도로", ["화면 너비에 맞춰 레이아웃이 자연스럽게 바뀌는 반응형 제작", "PC와 모바일을 따로 구성하는 적응형 제작", "실제 기기에서 확인하며 사용성 점검"]],
      "SEO": ["검색에 잘 노출되도록 구조 · 메타 · 속도 최적화", ["제목 · 설명 · OG 태그 등 메타 정보 작성", "제목 구조와 이미지 대체 텍스트 정리", "이미지 용량 줄이기 등 로딩 속도 개선"]],
      "Claude": ["AI 코딩 보조 도구로 퍼블리싱 작업 속도 향상, 직접 검수 후 적용", ["반복되는 코드 작성과 수정 속도 향상", "구현 방법을 비교하며 더 나은 방향 탐색", "결과물은 직접 검수하고 확인한 뒤 적용"]]
    };
    const find = name => (SK[name] || ["", []]);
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
      const [lead, pts] = find(name);
      panel.innerHTML = `<small>[ ${String(chips.indexOf(c) + 1).padStart(2, "0")} / ${String(chips.length).padStart(2, "0")} ]</small><strong>${name}</strong><p>${lead}</p><ul class="sk-points">${pts.map(t => `<li>${t}</li>`).join("")}</ul>`;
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
    if (!/전화|이메일/.test(label)) return;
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
  const FILES = {"html": "<div class=\"th-hero-inner\">\n  <h1 class=\"th-heading\" id=\"th-heading\">\n    사이즈 하나로 찾는 타이어,<br>가까운 <span class=\"accent\">타이어 온</span>에서 믿고 빠르게\n  </h1>\n  <p class=\"th-sub\" id=\"th-sub\">\n    단면폭·편평비·휠인치만 입력하면<br>딱 맞는 타이어를 바로 확인할 수 있어요.\n  </p>\n  <div class=\"th-card\">\n    <div class=\"th-tabs\">\n      <span class=\"th-tab active\" data-tab=\"size\">사이즈로 찾고 있어요</span>\n      <span class=\"th-tab-sep\"></span>\n      <span class=\"th-tab\" data-tab=\"brand\">브랜드로 찾고 있어요</span>\n    </div>", "css": ".th-hero .th-hero-inner .th-heading {\n  color: #242424;\n  font-size: 40px;\n  font-weight: 800;\n  line-height: 1.35;\n  margin: 0 0 20px;\n}\n.th-hero .th-hero-inner .th-heading .accent {\n  color: #f5c11c;\n}\n.th-hero .th-hero-inner .th-card {\n  background: #ffffff;\n  border-radius: 10px;\n  box-shadow: 0 20px 50px rgba(0,0,0,.35);\n  max-width: 1280px;\n  margin: 60px auto 0;\n  padding: 32px 30px 36px;\n  position: relative;\n}\n.th-hero .th-hero-inner .th-card .th-tabs .th-tab.active {\n  color: #2e5cb1;\n  font-weight: 800;\n  border-bottom-color: #2e5cb1;\n}", "js": "var heroHeading = document.getElementById('th-heading');\nvar heroSub = document.getElementById('th-sub');\n\n// 탭 전환\nvar tabs = document.querySelectorAll('.th-hero .th-tab');\nvar panels = {\n  size: document.getElementById('th-panel-size'),\n  brand: document.getElementById('th-panel-brand')\n};\ntabs.forEach(function(tab){\n  tab.addEventListener('click', function(){\n    var key = tab.getAttribute('data-tab');\n\n    tabs.forEach(function(t){ t.classList.remove('active'); });\n    Object.keys(panels).forEach(function(k){ panels[k].classList.remove('active'); });\n    tab.classList.add('active');\n    panels[key].classList.add('active');\n\n    var copy = HERO_COPY[key];\n    if(copy){\n      heroHeading.innerHTML = copy.heading;\n      heroSub.innerHTML = copy.sub;\n    }\n  });\n});"};
  const NAMES = { html: "index.html", css: "style.css", js: "script.js" };
  // 폰에서는 반응형(미디어쿼리)으로 작업한 CSS가 함께 보이도록 추가
  if (matchMedia("(max-width:700px)").matches) FILES.css += "\n@media (max-width: 700px) {\n  .th-hero .th-hero-inner .th-heading {\n    font-size: 26px;\n    margin: 0 0 14px;\n  }\n  .th-hero .th-hero-inner .th-card {\n    margin: 32px auto 0;\n    padding: 20px 16px 24px;\n  }\n}";
  const tk = document.createElement("div");
  tk.className = "term-wrap";
  tk.innerHTML = `<div class="ide">
    <div class="ide-bar"><i></i><i></i><i></i>
      <div class="ide-tabs">${Object.keys(NAMES).map(k => `<span data-f="${k}">${NAMES[k]}</span>`).join("")}</div>
      <span class="ide-run">▶ 실행</span></div>
    <div class="ide-body"><pre class="ide-code" aria-label="타이어 온 메인 히어로 원본 코드 (HTML, CSS, JS)"></pre>
    </div>
    <div class="ide-out" aria-hidden="true">
      <div class="sf-bar"><i></i><i></i><i></i>
        <span class="sf-nav"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>
        <a class="sf-url" href="https://tireon.co.kr/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>tireon.co.kr</a>
        <span class="sf-tools"><svg viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4M6 12v7h12v-7"/></svg><svg viewBox="0 0 24 24"><rect x="5" y="5" width="9" height="9" rx="1.5"/><path d="M10 18h7a2 2 0 002-2V9"/></svg></span></div>
      <picture><source media="(max-width:700px)" srcset="img/dg/tireon-hero-m.webp"><img src="img/dg/tireon-hero.webp" alt="타이어 온 메인 화면"></picture></div></div>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.append(tk); };   // 소개(수치) 다음에 배치
  setTimeout(place, 0);
  // 히어로(100vh 고정 영역) 아래 남는 빈 공간을 없애 다른 섹션 간격과 맞춤
  const trimGap = () => {
    const hero = $(".hero"), pin = $(".hero-pin"), cta = $(".hero .cta");
    if (!hero || !pin || !cta) return;
    if (document.documentElement.classList.contains("inapp")) { hero.style.marginBottom = ""; return; }
    hero.style.marginBottom = "0px";
    const gap = pin.offsetHeight - (cta.offsetTop + cta.offsetHeight);
    hero.style.marginBottom = -Math.max(0, gap - 8) + "px";
  };
  setTimeout(trimGap, 60); addEventListener("load", trimGap); let tgW = innerWidth; addEventListener("resize", () => { if (innerWidth !== tgW || !coarse) { tgW = innerWidth; trimGap(); } });

  const ide = $(".ide", tk), pre = $(".ide-code", tk), run = $(".ide-run", tk);
  // 폰(700px 이하)에서는 브라우저 바 없이 모바일 화면만, PC는 사파리 창 + PC 화면
  const mq = matchMedia("(max-width:700px)"), shot = $(".ide-out img", tk);
  const pickShot = () => { shot.src = mq.matches ? "img/dg/tireon-hero-m.webp" : "img/dg/tireon-hero.webp"; };
  pickShot(); mq.addEventListener("change", pickShot);
  // PC: 에디터 높이를 index.html 코드 분량에 맞춤 (폰은 기존 고정 높이 유지)
  const fitIde = () => {
    if (mq.matches) { ide.style.height = ""; ide.style.aspectRatio = ""; return; }
    const t = pre.cloneNode(false);
    t.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;height:auto;width:" + pre.clientWidth + "px";
    t.textContent = FILES.html.replace(/\s+$/, "") + " ";
    pre.parentNode.appendChild(t);
    const h = t.offsetHeight; t.remove();
    if (h) { ide.style.aspectRatio = "auto"; ide.style.height = ($(".ide-bar", tk).offsetHeight + h) + "px"; }
  };
  mq.addEventListener("change", fitIde); addEventListener("resize", fitIde); addEventListener("load", fitIde); setTimeout(fitIde, 400);
  setTimeout(fitIde, 100); document.fonts && document.fonts.ready && document.fonts.ready.then(fitIde);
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

  async function cycle() {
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
    ide.classList.remove("play"); show("html"); paint("html", 0, true);   // 다시 시작 전에 이전 코드(js)가 비치지 않도록 바로 비움
    await sleep(900);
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
    const vh = window.__vh || innerHeight;
    // 소개 문장: 화면 아래→중앙을 지나는 동안 단어가 차례로 진해짐
    if (words.length) {
      const r = about.getBoundingClientRect();
      const p = clamp((vh * .85 - r.top) / (vh * .55 + r.height * .6));
      const n = words.length * p;
      words.forEach((w, i) => w.classList.toggle("lit", i < n));
    }
    // 경력·진행 과정: 같은 방식의 레일 — 첫 점에서 마지막 점까지 선이 그려지고, 선 끝이 닿은 점이 켜짐
    [[timeline, ".row"], [stepsBox, "li"]].forEach(([box, sel]) => {
      if (!box) return;
      const rows = $$(sel, box); if (!rows.length) return;
      const bt = box.getBoundingClientRect().top;
      const mid = el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - bt; };
      const a = mid(rows[0]), z = mid(rows[rows.length - 1]), tip = vh * .6 - bt;
      box.style.setProperty("--rt", a.toFixed(1) + "px");
      box.style.setProperty("--rh", (z - a).toFixed(1) + "px");
      box.style.setProperty("--prog", clamp((tip - a) / Math.max(1, z - a)).toFixed(3));
      rows.forEach(r => r.classList.toggle("passed", mid(r) <= tip));
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();
})();


// 맨 위로 버튼: 첫 화면을 지나 스크롤하면 나타남
(() => {
  const btn = document.getElementById("to-top"); if (!btn) return;
  const upd = () => btn.classList.toggle("show", scrollY > innerHeight * .8);
  addEventListener("scroll", upd, { passive: true }); upd();
})();
