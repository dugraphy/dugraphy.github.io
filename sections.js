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


  // ----- SVG 터미널: 실제 작업물(타이어 온 메인 히어로 CSS)을 치는 모습. SVG+CSS만 사용 -----
  const tk = document.createElement("div");
  tk.className = "term-wrap";
  tk.innerHTML = `<svg class="tm" viewBox="0 0 800 372" role="img" aria-label="타이어 온 메인 히어로 CSS 코드를 작성하는 터미널 애니메이션"><defs><clipPath id="tc0"><rect class="w0 wp" x="24" y="66" width="752" height="28"/></clipPath><clipPath id="tc1"><rect class="w1 wp" x="24" y="96" width="752" height="28"/></clipPath><clipPath id="tc2"><rect class="w2 wp" x="24" y="126" width="752" height="28"/></clipPath><clipPath id="tc3"><rect class="w3 wp" x="24" y="156" width="752" height="28"/></clipPath><clipPath id="tc4"><rect class="w4 wp" x="24" y="186" width="752" height="28"/></clipPath><clipPath id="tc5"><rect class="w5 wp" x="24" y="216" width="752" height="28"/></clipPath><clipPath id="tc6"><rect class="w6 wp" x="24" y="246" width="752" height="28"/></clipPath><clipPath id="tc7"><rect class="w7 wp" x="24" y="276" width="752" height="28"/></clipPath><clipPath id="tc8"><rect class="w8 wp" x="24" y="306" width="752" height="28"/></clipPath></defs><rect class="tw" x="1" y="1" width="798" height="370" rx="10"/><path class="tl" d="M1 44h798"/><circle class="td" cx="26" cy="23" r="6"/><circle class="td" cx="46" cy="23" r="6"/><circle class="td" cx="66" cy="23" r="6"/><text class="tt" x="400" y="28" text-anchor="middle">dongwook — tireon.co.kr — zsh</text><g clip-path="url(#tc0)"><text x="28" y="86" class="pr" xml:space="preserve">$ code tireon/hero.css</text></g><g clip-path="url(#tc1)"><text x="28" y="116" class="" xml:space="preserve">.th-hero { min-height: 640px; padding: 80px 40px; }</text></g><g clip-path="url(#tc2)"><text x="28" y="146" class="" xml:space="preserve">.th-heading { font-size: 40px; font-weight: 800; }</text></g><g clip-path="url(#tc3)"><text x="28" y="176" class="" xml:space="preserve">.th-heading .accent { color: #f5c11c; }</text></g><g clip-path="url(#tc4)"><text x="28" y="206" class="" xml:space="preserve">.th-card { border-radius: 10px; padding: 32px 30px; }</text></g><g clip-path="url(#tc5)"><text x="28" y="236" class="" xml:space="preserve">.th-tab.active { color: #2e5cb1; font-weight: 800; }</text></g><g clip-path="url(#tc6)"><text x="28" y="266" class="pr" xml:space="preserve">$ open https://tireon.co.kr</text></g><g clip-path="url(#tc7)"><text x="28" y="296" class="ok" xml:space="preserve">✓ live → tireon.co.kr (main hero)</text></g><g clip-path="url(#tc8)"><text x="28" y="326" class="pr" xml:space="preserve">$ </text><rect class="cur" x="46" y="311" width="9" height="19"/></g></svg><div class="term-actions"><button type="button" class="term-share">이미지로 공유</button><span class="term-note"></span></div>`;
  const place = () => { const m = $(".fx-marquee"), ab = $("#about"); if (m) m.after(tk); else if (ab) ab.before(tk); };
  setTimeout(place, 0);

  // 공유: 터미널을 같은 크기의 PNG 이미지로 만들어 공유(지원 기기) 또는 저장
  async function termToPng() {
    const src = $(".tm", tk), rs = getComputedStyle(document.documentElement);
    const col = n => rs.getPropertyValue(n).trim();
    const fg = col("--fg") || "#111", bg = col("--bg") || "#f7f7f7", mu = col("--muted") || "#737373";
    const vb = src.viewBox.baseVal, W = vb.width, H = vb.height;
    const c = src.cloneNode(true);
    c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    c.setAttribute("width", W); c.setAttribute("height", H);
    $$(".wp", c).forEach(r => r.setAttribute("style", "transform:none"));
    const st = document.createElementNS("http://www.w3.org/2000/svg", "style");
    st.textContent = `text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:17px;fill:${bg}}
.tw{fill:${fg};stroke:${fg}}.tl{stroke:${mu};stroke-width:1;opacity:.5}.td{fill:${mu}}
.tt{font-size:13px;fill:${mu}}.pr{fill:${mu}}.ok{font-weight:700}.cur{fill:${bg}}`;
    c.insertBefore(st, c.firstChild);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)], { type: "image/svg+xml;charset=utf-8" }));
    const img = new Image(); img.src = url; await img.decode();
    const k = 2, cv = document.createElement("canvas"); cv.width = W * k; cv.height = H * k;
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(url);
    return new Promise(res => cv.toBlob(res, "image/png"));
  }
  const note = $(".term-note", tk);
  $(".term-share", tk).addEventListener("click", async () => {
    try {
      const blob = await termToPng();
      const file = new File([blob], "tireon-hero-css.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "타이어 온 · 메인 히어로 CSS" });
        note.textContent = "공유했어요";
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
        note.textContent = "이미지(PNG)로 저장했어요";
      }
    } catch (e) { if (e && e.name !== "AbortError") note.textContent = "이미지를 만들지 못했어요"; }
    setTimeout(() => (note.textContent = ""), 3000);
  });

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
