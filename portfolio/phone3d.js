// 실제 아이폰 15 Pro 3D 모델(img/iphone15pro.glb)을 three.js로 그리고,
// 폰 화면 자리에 작업 사이트(iframe)를 붙여서 같이 돌아가게 한다.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { CSS3DRenderer, CSS3DObject } from "three/addons/renderers/CSS3DRenderer.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL = "img/iphone15pro.glb";
const SCREEN_MESH = "xXDHkMplTIDAXLN";      // 모델 안에서 '화면'에 해당하는 메쉬 이름
const MO_W = 390, MO_H = 844;               // iframe 크기(모바일)
const DEG = Math.PI / 180;

let modelPromise = null;
function loadModel() {
  return modelPromise ||= (async () => {
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    const gltf = await loader.loadAsync(MODEL);
    const root = gltf.scene;
    root.updateMatrixWorld(true);
    let screen = null;
    root.traverse(n => { if (n.isMesh && n.name === SCREEN_MESH) screen = n; });
    if (!screen) throw new Error("screen mesh not found");
    const sbox = new THREE.Box3().setFromObject(screen);
    // 화면은 '구멍'으로 만들어서 뒤쪽에 깔린 iframe이 비쳐 보이게 한다
    screen.material = new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, blending: THREE.NoBlending });
    const box = new THREE.Box3().setFromObject(root);
    return { root, box, sbox };
  })();
}

export async function create({ stage, host, dev }) {
  const { root, box, sbox } = await loadModel();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  const canvas = renderer.domElement;
  canvas.className = "gl";
  host.after(canvas);
  const css = new CSS3DRenderer({ element: host });

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 4); scene.add(key);

  const FOV = 24;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);
  const flatScene = new THREE.Scene();
  const flatCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);
  flatCam.position.z = 1000;

  // 모델: 중심을 원점에 두고 높이가 1이 되도록 키운다. 정면은 -z 방향이므로 pivot을 180도 돌려 둔다.
  const model = root.clone(true);
  const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
  model.position.copy(center).negate();
  // 1 월드 단위 = 화면 1px 이 되도록 키운다(화면 가로 = 390). 아주 작은 숫자를 쓰면 iOS 사파리에서 CSS 3D 위치가 어긋난다.
  const sSize0 = sbox.getSize(new THREE.Vector3());
  const U = MO_W / sSize0.x;
  const spin = new THREE.Group(); spin.add(model); spin.scale.setScalar(U);
  const pivot = new THREE.Group(); pivot.add(spin); scene.add(pivot);
  const PH = size.y * U, PW = size.x * U;

  // 화면(iframe) 위치 = 모델의 화면 메쉬 중심
  const sc = sbox.getCenter(new THREE.Vector3()).sub(center), ss = sbox.getSize(new THREE.Vector3());
  const mScale = Math.max(ss.x / MO_W, ss.y / MO_H);
  const cssObj = new CSS3DObject(dev);
  function place(mobile, w, h, s) {
    if (mobile) {
      if (cssObj.parent !== spin) spin.add(cssObj);
      cssObj.position.copy(sc);
      cssObj.rotation.set(0, Math.PI, 0);
      cssObj.scale.setScalar(mScale);
    } else {
      if (cssObj.parent !== flatScene) flatScene.add(cssObj);
      cssObj.position.set(0, 0, 0); cssObj.rotation.set(0, 0, 0); cssObj.scale.setScalar(s);
    }
  }

  // ---- 좌 · 정면 · 우로 살짝 흔들리는 움직임 ----
  // 화면에 손(마우스)을 대면 그 자세 그대로 멈추고, 떼면 다시 흔들린다
  const SWAY = 24, SPEED = 0.55;            // 좌우 최대 각도(도), 속도(rad/s)
  let t = 0, spd = 1, off = 0, rx = -4, ry = 0;
  let mobile = false, held = false, visible = true, raf = 0, last = 0, release = 0;
  let W = 1, H = 1, dirty = true;

  function draw() {
    pivot.rotation.set(rx * DEG, Math.PI + ry * DEG, 0);
    renderer.render(scene, camera);
    css.render(scene, camera);
  }
  function frame(now) {
    raf = 0;
    if (!mobile || !visible) { last = 0; return; }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    const target = held || reduce ? 0 : 1;
    spd += (target - spd) * Math.min(1, dt * 6);          // 부드럽게 멈추고 부드럽게 다시 움직인다
    if (spd < 0.001) spd = 0;
    if (spd > 0) { t += dt * SPEED * spd; dirty = true; }
    if (Math.abs(off) > 0.05) { off *= Math.pow(0.04, dt); dirty = true; } else if (off) { off = 0; dirty = true; }
    if (dirty) {
      ry = SWAY * Math.sin(t) + off;
      rx = -4 + 2.2 * Math.sin(t * 0.7 + 1);
      draw(); dirty = false;
    }
    raf = requestAnimationFrame(frame);
  }
  const kick = () => { dirty = true; if (!raf && mobile && visible) raf = requestAnimationFrame(frame); };

  const hold = () => { clearTimeout(release); held = true; };
  const letGo = () => { clearTimeout(release); release = setTimeout(() => { held = false; kick(); }, 500); };
  dev.addEventListener("pointerenter", hold);
  dev.addEventListener("pointerdown", hold);
  dev.addEventListener("pointerleave", letGo);
  dev.addEventListener("pointercancel", letGo);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { threshold: 0.05 });
  io.observe(stage);

  function frameCamera() {
    const t = Math.tan(FOV * DEG / 2);
    const aspect = W / H;
    const fw = W < 600 ? 0.8 : 0.9;       // 좁은 화면은 좌우 여백을 남겨 페이지를 스크롤할 수 있게
    const d = Math.max((PH / 2) / (t * (W < 600 ? 0.82 : 0.92)), (PW / 2) / (t * aspect * fw));
    camera.aspect = aspect; camera.position.set(0, 0, d); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  }

  return {
    // PC(평면) / 모바일(3D) 배치
    layout({ device, w, h, s }) {
      W = Math.max(1, w); H = Math.max(1, h);
      mobile = device === "mo";
      canvas.style.display = mobile ? "block" : "none";   // three.js가 inline display:block을 넣어서 CSS로는 못 숨긴다
      css.setSize(W, H); renderer.setSize(W, H, false);
      flatCam.left = -W / 2; flatCam.right = W / 2; flatCam.top = H / 2; flatCam.bottom = -H / 2; flatCam.updateProjectionMatrix();
      place(mobile, W, H, s);
      if (mobile) { frameCamera(); draw(); kick(); }
      else css.render(flatScene, flatCam);
    },
    enter() { off = -55; t = 0; spd = 1; held = false; kick(); },
    dispose() {
      io.disconnect(); clearTimeout(release); cancelAnimationFrame(raf); raf = 0; mobile = false;
      renderer.dispose(); canvas.remove();
    },
  };
}

window.Phone3D = { create, preload: () => loadModel().catch(() => {}) };
window.dispatchEvent(new Event("phone3d-ready"));
