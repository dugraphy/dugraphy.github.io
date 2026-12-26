// ============ 여기만 수정하세요 ============
const CONFIG = {
  name: "이동욱",
  tagline: "디자인 경력 7년, 디자이너의 눈으로 구현하는 퍼블리셔입니다.",
  about: "식품 판매 회사 디자인팀을 거쳐, 병원 컨설팅 회사에서는 인하우스 디자이너로 병원 홈페이지를 디자인하고 퍼블리싱했습니다. 프리랜서로는 기획부터 디자인, 퍼블리싱, SEO, 유지보수까지 직접 맡아 쇼핑몰·병원·숙박·브랜딩 사이트를 제작했습니다. 디자인을 전공하고 7년간 디자인해 온 퍼블리셔로서, 반응형과 인터랙션은 물론 SEO와 페이지 속도까지 고려해 완성도 높은 화면을 만듭니다.",

  // 작업 실적
  stats: [
    ["66+", "제작 웹사이트", "2026년 11월 기준"],
    ["640+", "연간 유지보수 처리", "연간 건수 기준"],
    ["85/100", "평균 SEO 점수", "PageSpeed Insights 기준"],
    ["2.7s", "평균 페이지 속도", "PageSpeed Insights 기준"],
    ["7년+", "총 디자인 경력", "2019.02 ~ 현재"],
    ["95%", "크로스브라우징 호환", "PC 크롬·웨일·엣지 / 모바일 사파리·크롬"]
  ],

  // 주요 작업 — cat: commerce / clinic / lodging / branding
  // pages: 페이지 탭 (device: "pc" 또는 "mo"로 고정하면 PC/모바일 전환 버튼 대신 탭으로 구분)
  // type·period·share는 선택 항목
  works: [
    { title: "지유네피부과의원", cat: "clinic", img: "img/dg/jiune.jpg", type: "반응형 홈페이지 (26p)", period: "2023.06 ~ 2023.11", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [{ label: "메인", url: "https://dugraphy.github.io/jiune/main.html" }] },
    { title: "로아르피부과의원", cat: "clinic", img: "img/dg/loar.jpg", type: "반응형 서브페이지 (3p)", period: "2024.08 ~ 2024.11", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [
        { label: "울쎄라", url: "https://dugraphy.github.io/loar/ulthera.html" },
        { label: "써마지", url: "https://dugraphy.github.io/loar/thermage.html" },
        { label: "울써마지", url: "https://dugraphy.github.io/loar/ulthermage.html" }] },
    { title: "온지프롤로의원", cat: "clinic", img: "img/dg/onzy.jpg", type: "반응형 랜딩페이지 (1p)", period: "2023.10 ~ 2024.01", share: "기여도 100%",
      tags: ["Photoshop", "HTML5", "CSS3", "JavaScript", "jQuery", "SEO"],
      pages: [{ label: "랜딩", url: "https://dugraphy.github.io/onzy/main.html" }] },
    { title: "에스클래스성형외과의원", cat: "clinic", img: "img/sclass.jpg", type: "적응형 메인페이지 (PC 1p, MO 1p)", period: "2024.11 ~ 2024.12", share: "기여도 70%",
      tags: ["HTML5", "CSS3", "JavaScript", "jQuery"],
      pages: [
        { label: "PC", url: "https://dugraphy.github.io/sclass/pc-index.html", device: "pc" },
        { label: "모바일", url: "https://dugraphy.github.io/sclass/mo-index.html", device: "mo" }] },
    { title: "리턴항노화센터", cat: "clinic", type: "반응형 홈페이지 (2p)", period: "", share: "기여도 100%", img: "img/dg/return.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://aqua247201066982.imweb.me/" }] },
    { title: "칠링세레머니클럽", cat: "commerce", type: "반응형 쇼핑몰 (16p)", period: "", share: "기여도 100%", img: "img/dg/chilling.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://chillingceremony.club/" }] },
    { title: "비브릭", cat: "commerce", type: "반응형 쇼핑몰 (13p)", period: "", share: "기여도 100%", img: "img/dg/bebrick.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://bebrick.kr/" }] },
    { title: "메종드파팡", cat: "commerce", type: "반응형 쇼핑몰 (11p)", period: "", share: "기여도 100%", img: "img/dg/maison.jpg", tags: ["HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://maisondeparfum.co.kr/" }] },
    { title: "리맵", cat: "commerce", type: "적응형 쇼핑몰 (PC 13p, MO 13p)", period: "", share: "기여도 100%", img: "img/dg/remap.jpg", tags: ["상세이미지", "상품등록", "HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://remap.kr/" }] },
    { title: "타이어 온", cat: "commerce", type: "반응형 홈페이지 (8p)", period: "", share: "기여도 100%", img: "img/dg/tireon.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://tireon.co.kr/" }] },
    { title: "시네마스테이", cat: "lodging", type: "반응형 홈페이지 (5p)", period: "", share: "기여도 100%", img: "img/dg/cinemastay.jpg", tags: ["HTML5", "CSS", "JavaScript", "Photoshop"],
      pages: [{ label: "사이트", url: "https://aqua2472010612054.imweb.me/" }] },
    { title: "게스트하우스 디어문", cat: "lodging", type: "반응형 랜딩페이지 (1p)", period: "", share: "기여도 100%", img: "img/dg/dearmoon.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://dearmoonhostel.com/" }] },
    { title: "소중한마케팅", cat: "branding", type: "반응형 랜딩페이지 (1p)", period: "", share: "기여도 100%", img: "img/dg/sojung.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://sojunghan.company/" }] },
    { title: "온리그래퍼", cat: "branding", type: "반응형 홈페이지 (27p)", period: "", share: "기여도 100%", img: "img/dg/onlygrapher.jpg", tags: ["HTML5", "CSS", "JavaScript", "SEO", "Photoshop"],
      pages: [{ label: "사이트", url: "https://onlygrapher.co.kr/" }] }
  ],

  // 행사·상세페이지 레퍼런스 (카드를 누르면 팝업)
  refs: [
    { title: "티몬 (블랙딜)", img: "img/reference01.jpg", stats: "기여도 100% · 판매량 3,510 · 리뷰 1,483", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200819.html" }] },
    { title: "티몬 (필수특가)", img: "img/reference02.jpg", stats: "기여도 100% · 판매량 7,664 · 리뷰 2,782", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200825.html" }] },
    { title: "티몬 (필수특가)", img: "img/reference03.jpg", stats: "기여도 100% · 판매량 1,384 · 리뷰 534", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/201019.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference04.jpg", stats: "기여도 100% · 판매량 1,476 · 리뷰 534", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/201111.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference05.jpg", stats: "기여도 100% · 판매량 2,599 · 리뷰 1,040", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/210119.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference06.jpg", stats: "기여도 100% · 판매량 872 · 리뷰 280", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/210316.html" }] },
    { title: "티몬 (블랙딜)", img: "img/reference07.jpg", stats: "기여도 100% · 판매량 2,009 · 리뷰 896", pages: [{ label: "상세", url: "https://dugraphy.github.io/reference/200414.html" }] },
    { title: "아이디어스 (작가)", img: "img/reference08.jpg", stats: "기여도 60% · 작품 찜 2.8만 · 팔로워 3.3천", pages: [{ label: "작가페이지", url: "https://dugraphy.github.io/reference/idus.html" }] }
  ],

  // 웹 리디자인 — 지금은 화면에 표시하지 않음 (다시 넣으려면 index.html에 #redesign-grid 영역을 만들고 thumbs("#redesign-grid", CONFIG.redesign)를 호출)
  redesign: [
    { title: "한국예술종합학교", img: "img/karts.jpg", pages: [{ label: "메인", url: "https://dugraphy.github.io/karts/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/karts/styleguied.html" }] },
    { title: "데코뷰", img: "img/decoview.jpg", pages: [{ label: "메인", url: "https://dugraphy.github.io/decoview/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/decoview/styleguied.html" }] },
    { title: "야놀자", img: "img/yanolja.jpg", pages: [{ label: "메인", url: "https://dugraphy.github.io/yanolja/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/yanolja/styleguied.html" }] },
    { title: "CJ 제일제당", img: "img/cjchiljedang.jpg", pages: [{ label: "메인", url: "https://dugraphy.github.io/cjchiljedang/index.html" }, { label: "스타일가이드", url: "https://dugraphy.github.io/cjchiljedang/styleguied.html" }] }
  ],

  // 포스터·카드뉴스: 작은 썸네일은 img/design, 크게 볼 때는 기존 포트폴리오 저장소의 원본을 사용
  designBase: "https://dugraphy.github.io/2025_pf/img/",
  posterCount: 30,
  snsCount: 14,

  // 담당 업무
  services: [
    ["DESIGN", "웹 디자인", "홈페이지 구조 설계와 UI 시안 제작. 쇼핑몰·병원·브랜딩 사이트의 메인·서브·랜딩 페이지를 디자인했습니다."],
    ["PUBLISHING", "웹 퍼블리싱", "HTML5 · CSS3 · JavaScript · jQuery로 PC·모바일 반응형을 구현하고, 크로스브라우징과 속도·SEO까지 챙깁니다."],
    ["PROMOTION", "홍보 디자인", "병원 포스터, 카드뉴스, 티몬·아이디어스 상세페이지 등 이미지 홍보물을 기획 의도에 맞춰 제작했습니다."]
  ],
  process: [
    ["요구사항 파악", "목표·타겟·일정 확인, 참고 자료 정리"],
    ["구조 설계", "메뉴 구성, 페이지 구조, 방문자 동선 설계"],
    ["UI 디자인", "브랜드 아이덴티티를 반영한 시안 제작·수정"],
    ["퍼블리싱", "PC·모바일 반응형 구현, 인터랙션, 속도 개선"],
    ["최적화 · QC", "크로스브라우징 검수, 검색엔진(SEO) 최적화"],
    ["유지보수", "콘텐츠 수정, 기능 추가, 오류 대응"]
  ],

  skills: ["Web Design", "Adobe Photoshop", "Adobe Illustrator", "Adobe Lightroom", "HTML5", "CSS3", "JavaScript", "jQuery", "반응형 웹", "SEO"],
  skillDesc: [
    ["HTML", "레이아웃 구성 및 위치 선정"],
    ["CSS", "웹사이트 내 수정 및 디자인 구현"],
    ["JavaScript", "동작, 슬라이드쇼 등 다양한 인터랙션 구현"],
    ["Photoshop", "이미지 보정 및 누끼 작업"],
    ["Illustrator", "브랜드 로고, 기업 IR/PR, 브로슈어 제작"],
    ["Lightroom", "사진 촬영 및 이미지 보정"]
  ],
  career: [
    ["현재", "프리랜서 웹 디자이너 · 퍼블리셔 (활동명 디유그래픽 DUgraphic) · 홈페이지 제작·유지보수"],
    ["2022.02 ~ 2024.12", "병원컨설팅 컨펌 디자인팀 사원 ~ 대리"],
    ["2019.02 ~ 2021.07", "주식회사 동심컴퍼니 디자인팀 사원 ~ 주임"],
    ["수료", "그린컴퓨터아카데미 반응형 웹디자인(UIUX) & 웹퍼블리셔 과정"],
    ["졸업", "동의과학대학교 산업디자인과 (3.8 / 4.5)"],
    ["자격증", "컴퓨터그래픽스운용기능사 (2011.07)"]
  ],

  email: "aqua2470@naver.com",
  phone: "010-5874-9316",
  kakao: "aplus2470",
  contactText: ""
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
$("#theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};

// 정적 텍스트
function setName(name) {
  $("#hero-title").innerHTML = `웹 UI 디자이너 <br>퍼블리셔 <em>${esc(name)}</em>`;
  $("#foot-name").textContent = name;
  document.title = `${name} | Portfolio 2027`;
}
setName(CONFIG.name);
$("#hero-sub").textContent = CONFIG.tagline;
$("#about-text").textContent = CONFIG.about;
$("#contact-text").textContent = CONFIG.contactText;
$("#mail").href = "mailto:" + CONFIG.email;
$("#contact-list").innerHTML = [
  ["전화", CONFIG.phone, "tel:" + CONFIG.phone.replace(/-/g, "")],
  ["이메일", CONFIG.email, "mailto:" + CONFIG.email],
  ["카카오톡", CONFIG.kakao, ""],
  ["인스타그램", "@dugraphic", "https://www.instagram.com/dugraphic/"]
].map(([k, v, h]) => `<li><span>${esc(k)}</span>${h ? `<a href="${esc(h)}">${esc(v)}</a>` : esc(v)}</li>`).join("");
$("#skill-list").innerHTML = CONFIG.skills.map(s => `<span>${esc(s)}</span>`).join("");
$("#skill-desc").innerHTML = CONFIG.skillDesc.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join("");
$("#timeline").innerHTML = CONFIG.career.map(([w, t]) =>
  `<div class="row"><div class="when">${esc(w)}</div><div class="what">${esc(t)}</div></div>`).join("");
$("#studio-stats").innerHTML = CONFIG.stats.map(([n, l, s]) =>
  `<li><b>${esc(n)}</b><span>${esc(l)}</span><small>${esc(s)}</small></li>`).join("");
$("#studio-services").innerHTML = CONFIG.services.map(([k, t, d]) =>
  `<div class="card"><span class="period">${esc(k)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("");
$("#studio-process").innerHTML = CONFIG.process.map(([t, d], i) =>
  `<li><i>${String(i + 1).padStart(2, "0")}</i><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join("");

// ---------- 작업 뷰어 (페이지 안에서 바로 보기) ----------
const PC_W = 1920;   // PC 화면 해상도 1920 x 1080 (뷰어 비율 16:9)
const MO_W = 390;    // 모바일 화면 가로폭
const MO_H = 844;    // 모바일 화면 세로 (iPhone 15 Pro 비율)

// 3D 폰(three.js)은 모바일 화면이 필요할 때 처음 불러온다 (처음 접속 속도를 위해)
let phone3dPromise = null;
const load3D = () => phone3dPromise ||= window.Phone3D ? Promise.resolve(window.Phone3D)
  : import("./phone3d.js?v=29").then(() => window.Phone3D);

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
  function render(c) {
    [...filter.children].forEach(b => b.classList.toggle("on", b.dataset.c === c));
    grid.innerHTML = W.map((w, i) => ({ w, i })).filter(({ w }) => c === "all" || w.cat === c).map(({ w, i }) => `
      <div class="thumb" role="button" tabindex="0" data-i="${i}">
        <img src="${esc(w.img)}" alt="${esc(w.title)} 시안" loading="lazy" decoding="async" onload="this.classList.add('ld')">
        <span class="t-title">${esc(w.title)}<em class="t-cat">${esc(CAT[w.cat])}</em></span>
        ${w.type ? `<span class="t-stats">${esc(w.type)}</span>` : ""}
        ${(w.period || w.share) ? `<span class="t-period">${[w.period, w.share].filter(Boolean).map(esc).join(" · ")}</span>` : ""}
      </div>`).join("");
  }
  filter.onclick = e => { const b = e.target.closest("button"); if (b) render(b.dataset.c); };
  grid.onclick = e => {
    if (e.target.closest("a")) return;   // 바로가기 링크는 팝업 없이 새 탭으로
    const b = e.target.closest(".thumb");
    if (b) openWork(W[+b.dataset.i]);
  };
  grid.onkeydown = e => {
    if (e.key !== "Enter" || e.target.closest("a")) return;
    const b = e.target.closest(".thumb");
    if (b) openWork(W[+b.dataset.i]);
  };
  render("all");
})();

// 레퍼런스 썸네일 → 팝업 뷰어
const modal = $("#modal");
let modalView = null;
function openWork(s) {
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
  modal.showModal();
}
function closeModal() { modal.close(); }
modal.addEventListener("close", () => {
  if (modal.open) return;   // 닫자마자 다시 열린 경우(close 이벤트는 비동기)에는 지우지 않는다
  modalView && modalView.stop(); $("#m-viewer").innerHTML = "";
});
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
$("#m-close").onclick = closeModal;

function thumbs(sel, list, onOpen = (i, it) => openWork(it)) {
  $(sel).innerHTML = list.map((w, i) => `
    <button class="thumb" data-i="${i}">
      <img src="${esc(w.img)}" alt="${esc(w.title)} 시안" loading="lazy" decoding="async" onload="this.classList.add('ld')">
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
      title: `포스터 ${i + 1}`, thumb: `img/design/poster/${pad(i + 1)}.jpg`, full: [`${base}poster/poster_${i + 1}.jpg`] })),
    sns: Array.from({ length: CONFIG.snsCount }, (_, i) => ({
      title: `카드뉴스 ${i + 1}`, thumb: `img/design/sns/${pad(i + 1)}_1.jpg`, full: [1, 2, 3].map(k => `${base}sns/${pad(i + 1)}/0${k}.jpg`) })),
    ref: CONFIG.refs.map(r => ({ title: r.title, stats: r.stats, thumb: r.img, full: [r.full] }))
  };
  const tabs = $("#design-tabs"), grid = $("#design-grid"), lb = $("#lightbox"), body = $("#lb-body");
  let kind = "poster", idx = 0, gridKind = "poster";

  tabs.innerHTML = `<button data-k="poster">포스터 (${CONFIG.posterCount})</button><button data-k="sns">카드뉴스 (${CONFIG.snsCount})</button><button data-k="ref">상세페이지 (${CONFIG.refs.length})</button>`;
  function render(k) {
    kind = gridKind = k;
    [...tabs.children].forEach(b => b.classList.toggle("on", b.dataset.k === k));
    grid.className = "dgrid " + k;
    grid.innerHTML = sets[k].map((w, i) =>
      `<button data-i="${i}"><img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy" decoding="async" onload="this.classList.add('ld')">${w.stats ? `<span class="t-title">${esc(w.title)}</span><span class="t-stats">${esc(w.stats)}</span>` : ""}</button>`).join("");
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
      if (!lb.open) lb.showModal();
      return;
    }
    body.innerHTML = w.full.map((u, k) => `<img src="${esc(u)}" alt="${esc(w.title)}" decoding="async" onload="this.classList.add('ld')"${k === 0 ? ` style="background-image:url('${esc(w.thumb)}')"` : ""}>`).join("");
    body.scrollTop = 0;
    if (!lb.open) lb.showModal();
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
  grid.onclick = e => { const b = e.target.closest("button"); if (b) { kind = gridKind; open(+b.dataset.i); } };
  window.openLightboxSet = (k, i) => { kind = k; open(i); };
  $("#lb-prev").onclick = () => open(idx - 1);
  $("#lb-next").onclick = () => open(idx + 1);
  $("#lb-close").onclick = () => lb.close();
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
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
