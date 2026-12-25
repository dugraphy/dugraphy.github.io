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


  // ----- SVG 터미널: 코드를 치고 배포하는 모습을 SVG(+CSS)만으로 그림 (영상 없음) -----
  const tk = document.createElement("div");
  tk.className = "term-wrap";
  tk.innerHTML = `<svg class="tm" viewBox="0 0 800 340" role="img" aria-label="터미널에서 코드를 작성하고 배포하는 애니메이션"><defs><clipPath id="tc0"><rect class="w0 wp" x="24" y="66" width="752" height="28"/></clipPath><clipPath id="tc1"><rect class="w1 wp" x="24" y="96" width="752" height="28"/></clipPath><clipPath id="tc2"><rect class="w2 wp" x="24" y="126" width="752" height="28"/></clipPath><clipPath id="tc3"><rect class="w3 wp" x="24" y="156" width="752" height="28"/></clipPath><clipPath id="tc4"><rect class="w4 wp" x="24" y="186" width="752" height="28"/></clipPath><clipPath id="tc5"><rect class="w5 wp" x="24" y="216" width="752" height="28"/></clipPath><clipPath id="tc6"><rect class="w6 wp" x="24" y="246" width="752" height="28"/></clipPath><clipPath id="tc7"><rect class="w7 wp" x="24" y="276" width="752" height="28"/></clipPath></defs><rect class="tw" x="1" y="1" width="798" height="338" rx="10"/><path class="tl" d="M1 44h798"/><circle class="td" cx="26" cy="23" r="6"/><circle class="td" cx="46" cy="23" r="6"/><circle class="td" cx="66" cy="23" r="6"/><text class="tt" x="400" y="28" text-anchor="middle">dongwook — portfolio — zsh</text><g clip-path="url(#tc0)"><text x="28" y="86" class="pr" xml:space="preserve">$ code portfolio/index.html</text></g><g clip-path="url(#tc1)"><text x="28" y="116" class="" xml:space="preserve">&lt;section class="hero"&gt;</text></g><g clip-path="url(#tc2)"><text x="28" y="146" class="" xml:space="preserve">  &lt;h1&gt;Hello, I'm Dongwook.&lt;/h1&gt;</text></g><g clip-path="url(#tc3)"><text x="28" y="176" class="" xml:space="preserve">  &lt;p&gt;Web Designer · Publisher&lt;/p&gt;</text></g><g clip-path="url(#tc4)"><text x="28" y="206" class="" xml:space="preserve">&lt;/section&gt;</text></g><g clip-path="url(#tc5)"><text x="28" y="236" class="pr" xml:space="preserve">$ git push origin portfolio</text></g><g clip-path="url(#tc6)"><text x="28" y="266" class="ok" xml:space="preserve">✓ deployed → dugraphy.github.io</text></g><g clip-path="url(#tc7)"><text x="28" y="296" class="pr" xml:space="preserve">$ </text><rect class="cur" x="46" y="281" width="9" height="19"/></g></svg>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.before(tk); };
  setTimeout(place, 0);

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
