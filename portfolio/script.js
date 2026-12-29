// ============ 작업·디자인 데이터는 여기서 수정 (소개·경력·기술·연락 문구는 index.html에 직접 있습니다) ============
const CONFIG = {
  works: [
    { title: "지유네피부과의원", cat: "clinic", img: "img/dg/jiune.webp", type: "반응형 홈페이지 (26p)", period: "2023.06 ~ 2023.11", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [{ label: "메인", url: "https://dugraphy.github.io/jiune/main.html" }] },
    { title: "로아르피부과의원", cat: "clinic", img: "img/dg/loar.webp", type: "반응형 서브페이지 (3p)", period: "2024.08 ~ 2024.11", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [
        { label: "울쎄라", url: "https://dugraphy.github.io/loar/ulthera.html" },
        { label: "써마지", url: "https://dugraphy.github.io/loar/thermage.html" },
        { label: "울써마지", url: "https://dugraphy.github.io/loar/ulthermage.html" }] },
    { title: "온지프롤로의원", cat: "clinic", img: "img/dg/onzy.webp", type: "반응형 랜딩페이지 (1p)", period: "2023.10 ~ 2024.01", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [{ label: "랜딩", url: "https://dugraphy.github.io/onzy/main.html" }] },
    { title: "에스클래스성형외과의원", cat: "clinic", img: "img/dg/sclass.webp", type: "적응형 메인페이지 (PC 1p, MO 1p)", period: "2024.11 ~ 2024.12", share: "기여도 70%",
      tags: ["HTML5", "CSS3", "JavaScript", "jQuery"],
      pages: [
        { label: "PC", url: "https://dugraphy.github.io/sclass/pc-index.html", device: "pc" },
        { label: "모바일", url: "https://dugraphy.github.io/sclass/mo-index.html", device: "mo" }] },
    { title: "리턴항노화센터", cat: "clinic", type: "반응형 홈페이지 (2p)", period: "2025.08 ~ 2025.08 (약 2주)", share: "기여도 100%", img: "img/dg/return.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://aqua247201066982.imweb.me/" }] },
    { title: "칠링세레머니클럽", cat: "commerce", type: "반응형 쇼핑몰 (16p)", period: "2025.04 ~ 2025.05 (약 5주)", share: "기여도 100%", img: "img/dg/chilling.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://chillingceremony.club/" }] },
    { title: "비브릭", cat: "commerce", type: "반응형 쇼핑몰 (13p)", period: "2025.12 ~ 2026.02 (약 7주)", share: "기여도 100%", img: "img/dg/bebrick.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://bebrick.kr/" }] },
    { title: "메종드파팡", cat: "commerce", type: "반응형 쇼핑몰 (11p)", period: "2025.04 ~ 2025.06 (약 6주)", share: "기여도 100%", img: "img/dg/maison.webp", tags: ["HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://maisondeparfum.co.kr/" }] },
    { title: "리맵", cat: "commerce", type: "적응형 쇼핑몰 (PC 13p, MO 13p)", period: "2026.02 ~ 2026.03 (약 5주)", share: "기여도 100%", img: "img/dg/remap.webp", tags: ["상세이미지", "상품등록", "HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://remap.kr/" }] },
    { title: "타이어 온", cat: "commerce", type: "반응형 홈페이지 (8p)", period: "2026.09 ~ 2026.10 (약 4주)", share: "기여도 100%", img: "img/dg/tireon.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://tireon.co.kr/" }] },
    { title: "로에", cat: "commerce", type: "반응형 쇼핑몰 (12p)", period: "2026.10 ~ 2026.10 (약 3주)", share: "기여도 100%", img: "img/dg/loe.webp", tags: ["HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://line-of-essential.co.kr/" }] },
    { title: "시네마스테이", cat: "lodging", type: "반응형 홈페이지 (5p)", period: "2025.05 ~ 2025.06 (약 3주)", share: "기여도 100%", img: "img/dg/cinemastay.webp", tags: ["HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://aqua2472010612054.imweb.me/" }] },
    { title: "게스트하우스 디어문", cat: "lodging", type: "반응형 랜딩페이지 (1p)", period: "2025.03 ~ 2025.04 (약 2주)", share: "기여도 100%", img: "img/dg/dearmoon.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://dearmoonhostel.com/" }] },
    { title: "소중한마케팅", cat: "branding", type: "반응형 랜딩페이지 (1p)", period: "2025.06 ~ 2025.07 (약 3주)", share: "기여도 100%", img: "img/dg/sojung.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://sojunghan.company/" }] },
    { title: "온리그래퍼", cat: "branding", type: "반응형 홈페이지 (27p)", period: "2026.04 ~ 2026.04 (약 2주)", share: "기여도 100%", img: "img/dg/onlygrapher.webp", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://onlygrapher.co.kr/" }] }
  ],

  // 행사·상세페이지 레퍼런스 (카드를 누르면 팝업)
  refs: [
    { title: "티몬 (블랙딜)", img: "img/reference01.webp", stats: "기여도 100% · 판매량 3,510 · 리뷰 1,483", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200819.html" }] },
    { title: "티몬 (필수특가)", img: "img/reference02.webp", stats: "기여도 100% · 판매량 7,664 · 리뷰 2,782", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200825.html" }] },
    { title: "티몬 (필수특가)", img: "img/reference03.webp", stats: "기여도 100% · 판매량 1,384 · 리뷰 534", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/201019.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference04.webp", stats: "기여도 100% · 판매량 1,476 · 리뷰 534", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/201111.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference05.webp", stats: "기여도 100% · 판매량 2,599 · 리뷰 1,040", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/210119.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference06.webp", stats: "기여도 100% · 판매량 872 · 리뷰 280", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/210316.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference07.webp", stats: "기여도 100% · 판매량 2,009 · 리뷰 896", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200414.html" }] },
    { title: "아이디어스 (작가)", img: "img/reference08.webp", stats: "기여도 60% · 작품 찜 2.8만 · 팔로워 3.3천", pages: [{ label: "작가페이지", url: "https://dugraphy.github.io/reference/idus.html" }] }
  ],

  // 웹 리디자인 — 지금은 화면에 표시하지 않음 (다시 넣으려면 index.html에 #redesign-grid 영역을 만들고 thumbs("#redesign-grid", CONFIG.redesign)를 호출)
  redesign: [
    { title: "한국예술종합학교", img: "img/karts.webp", pages: [{ label: "메인", url: "https://dugraphy.github.io/karts/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/karts/styleguied.html" }] },
    { title: "데코뷰", img: "img/decoview.webp", pages: [{ label: "메인", url: "https://dugraphy.github.io/decoview/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/decoview/styleguied.html" }] },
    { title: "야놀자", img: "img/yanolja.webp", pages: [{ label: "메인", url: "https://dugraphy.github.io/yanolja/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/yanolja/styleguied.html" }] },
    { title: "CJ 제일제당", img: "img/cjchiljedang.webp", pages: [{ label: "메인", url: "https://dugraphy.github.io/cjchiljedang/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/cjchiljedang/styleguied.html" }] }
  ],

  // 포스터·카드뉴스: 작은 썸네일은 img/design, 크게 볼 때는 기존 포트폴리오 저장소의 원본을 사용
  designBase: "https://dugraphy.github.io/2025_pf/img/",
  posterCount: 30,
  snsCount: 14,
};
// ===========================================

const CAT = { commerce: "COMMERCE", clinic: "CLINIC", lodging: "LODGING", branding: "BRANDING" };

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// 테마
const root = document.documentElement;
const saved = localStorage.getItem("theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.dataset.theme = saved;
// 테마 전환: 다크로 갈 때는 위에서 아래로, 라이트로 갈 때는 아래에서 위로 파도가 밀려와 덮는다.
// 파도 모양 가장자리가 출렁이며 지나가고, 앞쪽에는 새 테마의 포인트 색 물결이 한 겹 먼저 지나간다.
// (View Transitions API. 미지원/모션 감소 설정이면 즉시 전환)
function setTheme(next) {
  const apply = () => { root.dataset.theme = next; localStorage.setItem("theme", next); };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(); return; }
  const down = next === "dark", W = innerWidth, H = innerHeight;
  const N = 110, STEPS = 46, DUR = 950;
  const A = Math.min(H * .085, W < 700 ? 54 : 84);              // 파도 높이
  const BAND = Math.max(30, H * .055);                          // 포인트 색 물결 두께
  const R = () => Math.random() * 6.28;
  const ph = [R(), R(), R(), R(), R()];
  const ease = t => .5 * (t * t * (3 - 2 * t)) + .5 * (1 - (1 - t) * (1 - t));
  // 가장자리 높이: 큰 물결(1~2개) + 중간 물결 + 잔물결을 서로 다른 속도·방향으로 겹쳐서 불규칙하게.
  // 가로 위치마다 큰 물결의 세기가 달라져(변조) 큰 파도 사이로 작은 물결이 교차해 지나간다.
  const edge = (i, p, k) => {
    const x = i / N * Math.PI * 2;
    const big = Math.sin(x * 1.3 - p * 7 + ph[0] + k) * (.55 + .45 * Math.sin(x * .7 + ph[3]));
    const mid = Math.sin(x * 3.4 + p * 12 + ph[1]) * (.5 + .5 * Math.sin(x * 1.9 - p * 3 + ph[4]));
    const small = Math.sin(x * 8.3 - p * 21 + ph[2]) * (.55 + .45 * Math.sin(x * 2.6 + p * 5 + ph[0]));
    const wave = big * .62 + mid * .3 + small * .2 + Math.sin(x * 14 + p * 17 + ph[3]) * .06;
    return p * (H + 2.8 * A) - 1.4 * A + A * wave;
  };
  const Y = y => down ? y : H - y;
  const poly = (p, band) => {
    const e = [], f = [];
    for (let i = 0; i <= N; i++) {
      const x = (W * i / N).toFixed(1), y0 = edge(i, p, 0);
      e.push(`${x}px ${Y(y0).toFixed(1)}px`);
      if (band) f.push(`${x}px ${Y(edge(i, p, .9) + band).toFixed(1)}px`);
    }
    const top = down ? 0 : H;
    return band
      ? `polygon(${e.join(",")},${f.reverse().join(",")})`
      : `polygon(0px ${top}px,${W}px ${top}px,${e.reverse().join(",")})`;
  };
  const frames = band => Array.from({ length: STEPS + 1 }, (_, k) => ({ clipPath: poly(ease(k / STEPS), band), offset: k / STEPS }));
  root.classList.add("theme-vt");
  const t = document.startViewTransition(() => {
    apply();
    const band = document.createElement("div");
    band.className = "theme-band";
    document.body.appendChild(band);
    root.__band = band;
  });
  t.ready.then(() => {
    const opt = { duration: DUR, easing: "linear", fill: "both" };
    root.animate(frames(0), { ...opt, pseudoElement: "::view-transition-new(root)" });
    root.animate(frames(BAND), { ...opt, pseudoElement: "::view-transition-new(band)" });
  }).catch(() => {});
  t.finished.finally(() => { root.classList.remove("theme-vt"); root.__band && root.__band.remove(); root.__band = null; });
}
document.querySelectorAll("#theme, #theme-fab").forEach(btn => btn.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// ---------- 작업 뷰어 (페이지 안에서 바로 보기) ----------
const PC_W = 1920;   // PC 화면 해상도 1920 x 1080 (뷰어 비율 16:9)
const MO_W = 390;    // 모바일 화면 가로폭
const MO_H = 844;    // 모바일 화면 세로 (iPhone 15 Pro 비율)

// 3D 폰(three.js)은 모바일 화면이 필요할 때 처음 불러온다 (처음 접속 속도를 위해)
let phone3dPromise = null;
const load3D = () => phone3dPromise ||= window.Phone3D ? Promise.resolve(window.Phone3D)
  : import("./phone3d.js?v=30").then(() => window.Phone3D);

// 팝업이 열리기 전에 미리 준비해 둔다: (1) 접속이 한가해지면 3D 폰·모델 파일을 받아 두고, (2) 카드에 손/마우스가 닿으면 그 사이트에 미리 연결해 둔다
(function () {
  const saver = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ""));
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1500));
  if (!saver) addEventListener("load", () => idle(() => setTimeout(() => load3D().then(P => P.preload && P.preload()).catch(() => {}), 1200), { timeout: 5000 }));
  const warmed = new Set();
  window.warmSite = item => item.pages.forEach(p => {
    let o; try { o = new URL(p.url).origin; } catch (e) { return; }
    if (warmed.has(o)) return; warmed.add(o);
    const l = document.createElement("link"); l.rel = "preconnect"; l.href = o; l.crossOrigin = ""; document.head.appendChild(l);
    const d = document.createElement("link"); d.rel = "dns-prefetch"; d.href = o; document.head.appendChild(d);
  });
})();

// el 안에 "페이지 탭 + PC/모바일 전환 + iframe" 뷰어를 만든다 (모바일은 아이폰 15 Pro 3D 모델)
function mountViewer(el, item, { lazy = true } = {}) {
  const phoneOnly = matchMedia("(max-width:700px)").matches;
  const pages = phoneOnly && item.pages.some(p => p.device !== "pc") ? item.pages.filter(p => p.device !== "pc") : item.pages;
  el.innerHTML = `
    <div class="v-bar">
      <div class="v-pages"></div>
      <div class="seg"><button data-d="pc">PC</button><button data-d="mo">모바일</button></div>
    </div>
    <div class="stage">
      <div class="floor"></div>
      <div class="css-host"><div class="device">
        <div class="sbar"><span class="clock"></span><span class="sicons">
          <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
          <svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 2.3c2.3 0 4.4.9 6 2.4l1-1.1A10.4 10.4 0 0 0 8.5.8C5.8.8 3.3 1.8 1.5 3.6l1 1.1a8.8 8.8 0 0 1 6-2.4zm0 3.4c1.4 0 2.700.5 3.700 1.400l1-1.100a7.200 7.200 0 0 0-9.500 0l1 1.100c1-.9 2.300-1.400 3.800-1.400zm0 3.300c-.7 0-1.300.3-1.800.7L8.500 11.700l1.800-2c-.5-.4-1.100-.7-1.800-.7z"/></svg>
          <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.500" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2"/><path d="M25 4.500v4c.8-.3 1.500-1.100 1.500-2s-.7-1.700-1.500-2z" opacity=".45"/></svg>
        </span></div>
        <iframe title="${esc(item.title)}" sandbox="allow-scripts allow-same-origin allow-popups allow-forms"></iframe>
        <div class="home-ind"><i></i></div>
      </div></div>
      <p class="hint"></p>
      <div class="skel" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </div>`;
  const stage = el.querySelector(".stage"), host = el.querySelector(".css-host"), dev = el.querySelector(".device");
  const frame = el.querySelector("iframe"), hint = el.querySelector(".hint");
  const pagesEl = el.querySelector(".v-pages"), segBtns = [...el.querySelectorAll(".seg button")];

  const clock = el.querySelector(".clock");
  const tick = () => { const d = new Date(); clock.textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  tick(); const clockTimer = setInterval(tick, 10000);

  let device = pages[0].device || (phoneOnly ? "mo" : "pc"), cur = 0, loaded = false;
  let ctrl = null, ctrlState = "none", dead = false;   // ctrlState: none | loading | ready | failed
  let frameReady = false, waitTimer = 0;
  // 사이트나 3D 폰이 준비되기 전에는 회색 자리표시(스켈레톤)를 보여준다
  const updateWait = () => stage.classList.toggle("wait", !frameReady || ctrlState === "loading");
  frame.addEventListener("load", () => { frameReady = true; updateWait(); });

  hint.textContent = "화면에 손을 대면 폰이 멈추고 바로 조작할 수 있어요";

  function ensure3D() {
    if (ctrlState !== "none" || dead) return;
    ctrlState = "loading"; stage.classList.add("is-loading"); updateWait();
    load3D().then(P => P.create({ stage, host, dev })).then(c => {
      if (dead) { c.dispose(); return; }
      ctrl = c; ctrlState = "ready";
      stage.classList.remove("is-loading"); stage.classList.add("three"); updateWait();
      layout(); if (device === "mo") ctrl.enter();
    }).catch(err => {
      console.warn("3D 폰을 불러오지 못해 평면 폰으로 보여줍니다:", err);
      ctrlState = "failed"; stage.classList.remove("is-loading"); stage.classList.add("flat-phone"); updateWait(); layout();
    });
  }

  function layout() {
    const inModal = !!stage.closest(".in-modal");
    if (phoneOnly) device = "mo";
    stage.dataset.device = device;
    // 모바일은 실제 폰처럼 세로로 길게(메인 뷰어), PC는 16:9 비율
    const narrow = matchMedia("(max-width:700px)").matches;     // 폰 화면
    if (!inModal) stage.style.height = (device === "mo" || narrow) ? `${Math.round(Math.min(MO_H + 90, innerHeight * 0.88))}px` : "";
    const w = stage.clientWidth, h = stage.clientHeight;
    if (device === "pc") {
      // 폰에서는 1280px 데스크톱 화면을 세로로 길게(모바일 폰 목업과 같은 높이) 보여준다. 그 외에는 1920x1080 고정, 팝업은 창 높이에 맞춤
      const pcw = narrow && !inModal ? 1280 : PC_W;
      const s = w / pcw;
      const ph = inModal || narrow ? h / s : PC_W * 9 / 16;
      dev.style.width = pcw + "px"; dev.style.height = ph + "px";
      if (ctrl) ctrl.layout({ device, w, h, s }); else dev.style.transform = `scale(${s})`;
    } else {
      dev.style.width = MO_W + "px"; dev.style.height = MO_H + "px";
      if (ctrl) ctrl.layout({ device, w, h, s: 1 });
      else if (ctrlState === "failed") {            // 3D를 못 불러왔을 때: 정면 폰 틀
        const s = Math.min(1, (w - 60) / (MO_W + 20), (h - 40) / (MO_H + 20));
        dev.style.transform = `translate(-50%,-50%) scale(${s})`;
      } else if (loaded) ensure3D();
    }
    segBtns.forEach(b => b.classList.toggle("on", b.dataset.d === device));
  }
  function show(i, load = true) {
    cur = i;
    const p = pages[i];
    const was = device;
    if (p.device) device = p.device;
    [...pagesEl.children].forEach((b, k) => b.classList.toggle("on", k === i));
    if (load) {
      frameReady = false; updateWait(); clearTimeout(waitTimer); waitTimer = setTimeout(() => { frameReady = true; updateWait(); }, 20000);
      frame.src = p.url; loaded = true;
    }
    layout();
    if (device === "mo" && was !== "mo" && ctrl) ctrl.enter();
  }
  pagesEl.innerHTML = pages.map(p => `<button>${esc(p.label)}</button>`).join("");
  if (pages.length < 2) pagesEl.style.display = "none";
  // 페이지마다 PC/모바일이 정해진 작업(적응형)은 전환 버튼을 숨겨 중복을 없앤다
  if (phoneOnly || pages.every(p => p.device)) el.querySelector(".seg").style.display = "none";
  [...pagesEl.children].forEach((b, i) => b.onclick = () => show(i));
  segBtns.forEach(b => b.onclick = () => {
    const was = device; device = b.dataset.d; layout();
    if (device === "mo" && was !== "mo" && ctrl) ctrl.enter();
  });
  new ResizeObserver(layout).observe(stage);

  if (lazy) {
    show(cur, false);
    new IntersectionObserver((ents, ob) => {
      if (ents[0].isIntersecting) { if (!loaded) show(cur); ob.disconnect(); }
    }, { rootMargin: "300px" }).observe(el);
  } else show(0);
  return { stop() { dead = true; clearInterval(clockTimer); clearTimeout(waitTimer); frame.src = "about:blank"; if (ctrl) ctrl.dispose(); } };
}

// 작업 카드(카테고리 필터) → 누르면 팝업에서 PC/모바일 화면 보기
(function () {
  const W = CONFIG.works;
  const filter = $("#case-filter"), grid = $("#case-grid");

  const cats = [["all", "ALL"], ...Object.entries(CAT)];
  filter.innerHTML = cats.map(([k, l]) => `<button data-c="${k}">${l}</button>`).join("");
  // 카드는 한 번만 만들어 두고(이미지도 다시 받지 않음), 카테고리를 누르면 보이는 카드만 바꿔 끼운다
  const cards = W.map((w, i) => {
    const t = document.createElement("template");
    t.innerHTML = `
      <div class="thumb" role="button" tabindex="0" data-i="${i}">
        <img src="${esc(w.img)}?v=2" alt="${esc(w.title)} 시안" loading="lazy" decoding="async" onload="this.classList.add('ld')">
        <span class="t-title">${esc(w.title)}<em class="t-cat">${esc(CAT[w.cat])}</em></span>
        ${w.type ? `<span class="t-stats">${esc(w.type)}</span>` : ""}
        ${(w.period || w.share) ? `<span class="t-period">${[w.period, w.share].filter(Boolean).map(esc).join(" · ")}</span>` : ""}
      </div>`.trim();
    return t.content.firstElementChild;
  });
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = null, token = 0;
  // 나가는 카드: 순서대로 작아지며 사라짐 → 남는 카드: 새 자리로 미끄러짐 → 들어오는 카드: 통통 튀며 등장
  async function render(c) {
    if (c === current) return;
    const first = current === null;
    current = c;
    const my = ++token;
    [...filter.children].forEach(b => b.classList.toggle("on", b.dataset.c === c));
    const want = W.map((w, i) => i).filter(i => c === "all" || W[i].cat === c);
    const wantSet = new Set(want);
    const prev = [...grid.children];
    prev.forEach(el => el.getAnimations().forEach(a => a.cancel()));
    grid.getAnimations().forEach(a => a.cancel());
    grid.style.minHeight = "";
    if (first || reduceMotion.matches || !prev.length) { grid.replaceChildren(...want.map(i => cards[i])); return; }

    const oldH = grid.offsetHeight;
    const leaving = prev.filter(el => !wantSet.has(+el.dataset.i));
    if (leaving.length) {
      grid.style.minHeight = oldH + "px";
      await Promise.all(leaving.map((el, k) => el.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.84) translateY(14px) rotate(-2deg)" }],
        { duration: 280, delay: k * 35, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" }
      ).finished.catch(() => {})));
      if (my !== token) return;
    }
    const firstRects = new Map(prev.filter(el => wantSet.has(+el.dataset.i)).map(el => [el, el.getBoundingClientRect()]));
    leaving.forEach(el => el.getAnimations().forEach(a => a.cancel()));
    grid.style.minHeight = "";
    grid.replaceChildren(...want.map(i => cards[i]));

    let n = 0;
    want.forEach(i => {
      const el = cards[i], r0 = firstRects.get(el);
      if (r0) {                                                   // 남는 카드: 이전 자리에서 새 자리로
        const r1 = el.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
        if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.2,.9,.25,1)" });
      } else {                                                     // 새 카드: 통통 튀며 등장
        el.animate(
          [{ opacity: 0, transform: "translateY(34px) scale(.86) rotate(2deg)" }, { opacity: 1, transform: "none" }],
          { duration: 640, delay: 120 + n++ * 55, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" });
      }
    });
    const newH = grid.offsetHeight;                                // 줄어들 때는 아래 내용이 한 번에 끌려오지 않게 높이를 천천히 줄임
    if (newH < oldH) grid.animate([{ minHeight: oldH + "px" }, { minHeight: newH + "px" }], { duration: 620, easing: "cubic-bezier(.2,.9,.25,1)" });
  }
  filter.onclick = e => { const b = e.target.closest("button"); if (b) render(b.dataset.c); };
  ["pointerover", "touchstart", "focusin"].forEach(ev => grid.addEventListener(ev, e => { const t = e.target.closest && e.target.closest(".thumb"); if (t) window.warmSite(W[+t.dataset.i]); }, { passive: true }));
  grid.onclick = e => {
    if (e.target.closest("a")) return;   // 바로가기 링크는 팝업 없이 새 탭으로
    const b = e.target.closest(".thumb");
    if (b) openWork(W[+b.dataset.i], b);
  };
  grid.onkeydown = e => {
    if (e.key !== "Enter" || e.target.closest("a")) return;
    const b = e.target.closest(".thumb");
    if (b) openWork(W[+b.dataset.i], b);
  };
  render("all");
})();

// ---------- 팝업 열기·닫기 모션: 누른 카드에서 커지며 열리고, 닫을 때 그 자리로 작아지며 사라짐 ----------
const motionOK = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
function fromRect(dlg, origin, fallback) {
  const d = dlg.getBoundingClientRect(), r = origin && origin.isConnected ? origin.getBoundingClientRect() : null;
  if (!r || !r.width || !d.width) return fallback;
  const dx = (r.left + r.width / 2) - (d.left + d.width / 2), dy = (r.top + r.height / 2) - (d.top + d.height / 2);
  return `translate(${dx}px,${dy}px) scale(${Math.max(.16, Math.min(.9, r.width / d.width))})`;
}
function showDlg(dlg, origin) {
  if (origin) dlg._origin = origin;
  if (dlg.open) return;
  dlg._anims && dlg._anims.forEach(a => a.cancel());
  dlg.showModal();
  if (!motionOK()) return;
  const from = fromRect(dlg, dlg._origin, "translateY(28px) scale(.94)");
  const a = dlg.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.9,.2,1)" });
  dlg._anims = [a];
  try { dlg._anims.push(dlg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: "ease-out", pseudoElement: "::backdrop" })); } catch (e) {}
}
function hideDlg(dlg) {
  if (!dlg.open || dlg._closing) return;
  if (!motionOK()) { dlg.close(); return; }
  dlg._closing = true;
  dlg._anims && dlg._anims.forEach(a => a.cancel());
  const to = fromRect(dlg, dlg._origin, "translateY(20px) scale(.95)");
  const a = dlg.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: to }], { duration: 320, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" });
  dlg._anims = [a];
  try { dlg._anims.push(dlg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: "ease-in", fill: "forwards", pseudoElement: "::backdrop" })); } catch (e) {}
  a.finished.then(() => { dlg.close(); }).catch(() => {}).finally(() => { dlg._anims && dlg._anims.forEach(x => x.cancel()); dlg._anims = null; dlg._closing = false; });
}
// ESC 로 닫을 때도 같은 모션
["modal", "lightbox"].forEach(id => { const d = document.getElementById(id); d && d.addEventListener("cancel", e => { e.preventDefault(); hideDlg(d); }); });

// 레퍼런스 썸네일 → 팝업 뷰어
const modal = $("#modal");
let modalView = null;
function openWork(s, origin) {
  $("#m-title").textContent = s.title;
  const box = $("#m-viewer");
  box.innerHTML = `<div class="v-info"><span class="period">${esc(CAT[s.cat])}</span>
      ${s.type ? `<span class="muted">${esc(s.type)}</span>` : ""}
      ${s.period ? `<span class="muted">${esc(s.period)}</span>` : ""}
      ${s.share ? `<span class="share">${esc(s.share)}</span>` : ""}
      <span class="tags">${s.tags.map(t => `<i>${esc(t)}</i>`).join("")}</span>
      <span class="v-links">${s.pages.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.label)} 바로가기 ↗</a>`).join("")}</span></div><div class="v-mount"></div>`;
  modalView && modalView.stop();
  modalView = mountViewer(box.querySelector(".v-mount"), s, { lazy: false });
  showDlg(modal, origin);
}
function closeModal() { hideDlg(modal); }
modal.addEventListener("close", () => {
  if (modal.open) return;   // 닫자마자 다시 열린 경우(close 이벤트는 비동기)에는 지우지 않는다
  modalView && modalView.stop(); $("#m-viewer").innerHTML = "";
});
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
$("#m-close").onclick = closeModal;

function thumbs(sel, list, onOpen = (i, it) => openWork(it)) {
  $(sel).innerHTML = list.map((w, i) => `
    <button class="thumb" data-i="${i}">
      <img src="${esc(w.img)}?v=2" alt="${esc(w.title)} 시안" loading="lazy" decoding="async" onload="this.classList.add('ld')">
      <span class="t-title">${esc(w.title)}</span>
      ${w.stats ? `<span class="t-stats">${esc(w.stats)}</span>` : ""}
    </button>`).join("");
  $(sel).onclick = e => { const b = e.target.closest(".thumb"); if (b) onOpen(+b.dataset.i, list[b.dataset.i]); };
}
// 레퍼런스는 포스터처럼 긴 이미지 한 장으로 보여준다 (reference/○○.html 과 같은 이름의 .jpg)
CONFIG.refs.forEach(r => { r.full = r.pages[0].url.replace(/\.html$/, ".jpg"); });

// ---------- 포스터 · 카드뉴스 ----------
(function () {
  const pad = n => String(n).padStart(2, "0");
  const base = CONFIG.designBase;
  const sets = {
    poster: Array.from({ length: CONFIG.posterCount }, (_, i) => ({
      title: `포스터 ${i + 1}`, thumb: `img/design/poster/${pad(i + 1)}.webp`, full: [`${base}poster/poster_${i + 1}.jpg`] })),
    sns: Array.from({ length: CONFIG.snsCount }, (_, i) => ({
      title: `카드뉴스 ${i + 1}`, thumb: `img/design/sns/${pad(i + 1)}_1.webp`, full: [1, 2, 3].map(k => `${base}sns/${pad(i + 1)}/0${k}.jpg`) })),
    ref: CONFIG.refs.map(r => ({ title: r.title, stats: r.stats, thumb: r.img, full: [r.full] }))
  };
  const tabs = $("#design-tabs"), grid = $("#design-grid"), lb = $("#lightbox"), body = $("#lb-body");
  let kind = "poster", idx = 0, gridKind = "poster";

  tabs.innerHTML = `<button data-k="poster">포스터 (${CONFIG.posterCount})</button><button data-k="sns">카드뉴스 (${CONFIG.snsCount})</button><button data-k="ref">상세페이지 (${CONFIG.refs.length})</button>`;
  const reduceM = matchMedia("(prefers-reduced-motion: reduce)");
  let shown = null, dToken = 0;
  // 탭을 바꾸면: 기존 카드가 차례로 사라지고 → 새 카드가 통통 튀며 등장 (모션 감소 설정이면 바로 교체)
  async function render(k) {
    if (k === shown) return;
    const firstTime = shown === null;
    shown = k;
    const my = ++dToken;
    kind = gridKind = k;
    [...tabs.children].forEach(b => b.classList.toggle("on", b.dataset.k === k));
    const old = [...grid.children];
    old.forEach(el => el.getAnimations().forEach(a => a.cancel()));
    const anim = !firstTime && !reduceM.matches && old.length > 0;
    const oldH = grid.offsetHeight;
    if (anim) {
      grid.style.minHeight = oldH + "px";
      await Promise.all(old.slice(0, 16).map((el, i) => el.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.88) translateY(12px)" }],
        { duration: 240, delay: Math.min(i, 9) * 24, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" }).finished.catch(() => {})));
      if (my !== dToken) return;
    }
    grid.className = "dgrid " + k;
    grid.innerHTML = sets[k].map((w, i) =>
      `<button data-i="${i}"><img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy" decoding="async" onload="this.classList.add('ld')">${w.stats ? `<span class="t-title">${esc(w.title)}</span><span class="t-stats">${esc(w.stats)}</span>` : ""}</button>`).join("");
    grid.style.minHeight = "";
    if (anim) {
      [...grid.children].slice(0, 16).forEach((el, i) => el.animate(
        [{ opacity: 0, transform: "translateY(30px) scale(.88) rotate(2deg)" }, { opacity: 1, transform: "none" }],
        { duration: 620, delay: 100 + Math.min(i, 11) * 50, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" }));
      const newH = grid.offsetHeight;
      if (newH < oldH) grid.animate([{ minHeight: oldH + "px" }, { minHeight: newH + "px" }], { duration: 620, easing: "cubic-bezier(.2,.9,.25,1)" });
    }
  }
  function open(i) {
    const list = sets[kind];
    idx = (i + list.length) % list.length;
    const w = list[idx];
    $("#lb-title").textContent = `${w.title}${w.stats ? " · " + w.stats : ""}  (${idx + 1} / ${list.length})`;
    body.className = "lb-body " + kind;
    if (kind === "sns") {
      body.innerHTML = `<div class="ig"><div class="ig-top"><i></i><b>dugraphic</b></div>
        <div class="ig-track">${w.full.map(u => `<img src="${esc(u)}" alt="${esc(w.title)}" decoding="async" onload="this.classList.add('ld')">`).join("")}</div>
        <button class="ig-a prev" aria-label="이전 장" hidden>‹</button><button class="ig-a next" aria-label="다음 장">›</button>
        <span class="ig-n">1/${w.full.length}</span>
        <div class="ig-dots">${w.full.map((_, k) => `<i${k ? "" : ' class="on"'}></i>`).join("")}</div></div>`;
      igInit(body.querySelector(".ig"));
      if (!lb.open) showDlg(lb, lbOrigin);
      return;
    }
    body.innerHTML = w.full.map((u, k) => `<img src="${esc(u)}" alt="${esc(w.title)}" decoding="async" onload="this.classList.add('ld')"${k === 0 ? ` style="background-image:url('${esc(w.thumb)}')"` : ""}>`).join("");
    body.scrollTop = 0;
    if (!lb.open) showDlg(lb, lbOrigin);
  }
  function igInit(ig) {
    const tr = ig.querySelector(".ig-track"), n = tr.children.length, dots = ig.querySelectorAll(".ig-dots i");
    const prev = ig.querySelector(".prev"), next = ig.querySelector(".next"), cnt = ig.querySelector(".ig-n");
    const cur = () => Math.round(tr.scrollLeft / tr.clientWidth);
    const go = k => tr.scrollTo({ left: k * tr.clientWidth, behavior: "smooth" });
    tr.addEventListener("scroll", () => {
      const c = Math.min(n - 1, Math.max(0, cur()));
      dots.forEach((d, k) => d.classList.toggle("on", k === c));
      cnt.textContent = `${c + 1}/${n}`;
      prev.hidden = c === 0; next.hidden = c === n - 1;
    }, { passive: true });
    prev.onclick = () => go(cur() - 1);
    next.onclick = () => go(cur() + 1);
    ig.go = d => { const c = cur() + d; if (c < 0 || c >= n) return false; go(c); return true; };
  }
  tabs.onclick = e => { const b = e.target.closest("button"); if (b) render(b.dataset.k); };
  let lbOrigin = null;
  grid.onclick = e => { const b = e.target.closest("button"); if (b) { kind = gridKind; lbOrigin = b; open(+b.dataset.i); } };
  window.openLightboxSet = (k, i) => { kind = k; open(i); };
  $("#lb-prev").onclick = () => open(idx - 1);
  $("#lb-next").onclick = () => open(idx + 1);
  $("#lb-close").onclick = () => hideDlg(lb);
  lb.addEventListener("click", e => { if (e.target === lb) hideDlg(lb); });
  lb.addEventListener("close", () => { if (!lb.open) body.innerHTML = ""; });
  lb.addEventListener("keydown", e => {
    const ig = body.querySelector(".ig");
    if (e.key === "ArrowLeft" && !(ig && ig.go(-1))) open(idx - 1);
    if (e.key === "ArrowRight" && !(ig && ig.go(1))) open(idx + 1);
  });
  render("poster");
})();

// 모바일 햄버거 메뉴
(function () {
  const nav = document.querySelector(".nav"), b = $("#burger");
  const set = o => { nav.classList.toggle("open", o); b.setAttribute("aria-expanded", o); };
  b.onclick = () => set(!nav.classList.contains("open"));
  $("#gnb").addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", e => { if (!nav.contains(e.target)) set(false); });
})();
