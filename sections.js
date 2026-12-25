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


  // ----- SVG 티커: 코드로 그린 원형 일러스트가 스크롤 따라 흐름 (사진·영상 없이 SVG만 사용) -----
  const ART = [
    `<rect x="42" y="56" width="116" height="88" rx="6"/><path d="M42 76h116"/><circle class="d" cx="54" cy="66" r="2.5"/><circle class="d" cx="64" cy="66" r="2.5"/><circle class="d" cx="74" cy="66" r="2.5"/><path d="M58 94h50M58 108h84M58 122h36"/>`,
    `<path d="M80 72 52 100l28 28M120 72l28 28-28 28" /><path class="pulse" d="M110 66 90 134"/>`,
    `<path d="M78 62v82l22-20 14 32 14-7-14-31 30-2z"/><circle class="ring" cx="78" cy="62" r="14"/><circle class="ring r2" cx="78" cy="62" r="14"/>`,
    `<rect x="48" y="48" width="48" height="60" rx="3"/><rect x="104" y="48" width="48" height="28" rx="3"/><rect x="104" y="84" width="48" height="24" rx="3"/><rect x="48" y="116" width="104" height="36" rx="3"/>`,
    `<rect x="70" y="40" width="60" height="120" rx="12"/><path d="M92 50h16"/><rect x="80" y="64" width="40" height="30" rx="3"/><path d="M80 106h40M80 118h28M80 130h34"/>`,
    `<text x="100" y="116" text-anchor="middle" font-size="68" font-weight="700" letter-spacing="-3" class="t">Aa</text><path d="M56 132h88"/>`,
    `<path class="draw" d="M44 138C60 54 100 54 100 100S140 146 156 62"/><rect class="d" x="40" y="134" width="8" height="8"/><rect class="d" x="152" y="58" width="8" height="8"/><path d="M48 138 66 98M152 62l-18 40" stroke-dasharray="3 4"/>`,
    `<circle cx="82" cy="88" r="32"/><circle cx="118" cy="88" r="32"/><circle cx="100" cy="120" r="32"/>`
  ];
  const tk = document.createElement("div");
  tk.className = "svg-ticker"; tk.setAttribute("aria-hidden", "true");
  const set = ART.map((a, i) => `<svg class="${i % 2 ? "" : "inv"}" viewBox="0 0 200 200"><circle class="bgc" cx="100" cy="100" r="99"/><g class="art">${a}</g></svg>`).join("");
  tk.innerHTML = `<div class="st-track">${set}${set}${set}</div>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.before(tk); };
  setTimeout(place, 0);
  const track = $(".st-track", tk);
  function ticker() {
    const w = track.scrollWidth / 3;
    track.style.transform = `translate3d(${(-w + ((scrollY * .5) % w)).toFixed(1)}px,0,0)`;
  }

  // ----- 스크롤 연동 -----
  const timeline = $("#timeline"), steps = $$("#studio-process li");
  const stepsBox = $("#studio-process");
  let ticking = false;
  function frame() {
    ticking = false;
    const vh = innerHeight;
    if (!reduce) ticker();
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
