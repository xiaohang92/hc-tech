import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Dimensions in scene units. The display artwork is drawn once per layer.
export function devices(host, art, finish) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 60);
  function texture(w, h, paint) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    paint(c.getContext("2d"));
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }
  const studio = texture(512, 256, (c) => {
    const grad = c.createLinearGradient(0, 0, 0, 256);
    ["#fff9ec", "#9eabb6", "#262c35", "#ede1ca", "#7e8992"].forEach((v, i) =>
      grad.addColorStop(i / 4, v),
    );
    c.fillStyle = grad;
    c.fillRect(0, 0, 512, 256);
    c.fillStyle = "#fff";
    for (const x of [12, 154, 190, 360, 477]) c.fillRect(x, 30, 21, 146);
  });
  studio.mapping = T.EquirectangularReflectionMapping;
  scene.environment = studio;
  scene.add(new T.HemisphereLight("#fffaf4", "#d2af8c", 1.25));
  for (const [x, y, z, power] of [
    [-5, 7, 4, 2.1],
    [5, 2, -3, 2.5],
  ]) {
    const key = new T.DirectionalLight("#fff8ee", power);
    key.position.set(x, y, z);
    scene.add(key);
  }
  const metal = new T.MeshStandardMaterial({
    color: "#bbc2c6",
    metalness: 0.89,
    roughness: 0.23,
  });
  const dark = new T.MeshStandardMaterial({
    color: "#151c22",
    metalness: 0.48,
    roughness: 0.25,
  });
  const glass = new T.MeshStandardMaterial({
    color: "#080d12",
    metalness: 0.7,
    roughness: 0.14,
  });
  function put(parent, obj, x, y, z) {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  }
  function block(g, m, x, y, z, w, h, d, r = 0.05) {
    return put(
      g,
      new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m),
      x,
      y,
      z,
    );
  }
  function face(g, map, x, y, z, w, h) {
    return put(
      g,
      new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      ),
      x,
      y,
      z,
    );
  }
  function rounded(c, x, y, w, h, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function text(c, s, x, y, font, color = "#133e32") {
    c.font = font;
    c.fillStyle = color;
    c.fillText(s, x, y);
  }
  function button(c, x, y) {
    rounded(c, x, y, 294, 76, 38, "#164737");
    text(c, "Check dates ↗", x + 34, y + 49, "bold 30px Arial", "#fffdf4");
  }
  const monitor = put(scene, new T.Group(), -0.58, 0.4, 0);
  block(monitor, metal, 0, -2.08, -0.35, 1.3, 1.4, 0.19).rotation.x = -0.23;
  block(monitor, metal, 0, -2.78, -0.12, 2.36, 0.106, 1.32);
  block(monitor, metal, 0, 0, -0.12, 7.32, 4.58, 0.29, 0.14);
  block(monitor, dark, 0, 0, 0.02, 7.24, 4.5, 0.09);
  block(monitor, glass, 0, 2.175, 0.07, 0.08, 0.08, 0.025);
  const layers = [];
  function sheet(w, h, x, y, paint) {
    const i = layers.length;
    const m = face(
      monitor,
      texture(w, h, paint),
      x,
      y,
      0.084 + i * 0.015,
      w / 200,
      h / 200,
    );
    m.renderOrder = i + 1;
    layers.push(m);
  }
  sheet(1400, 850, 0, 0, (c) => {
    rounded(c, 0, 0, 1400, 850, 14, "#fffdf3");
    for (let i = 0; i < 14; i++) rounded(c, i * 100, 0, 1, 850, 0, "#f4efe5");
  });
  sheet(1400, 84, 0, 1.915, (c) => {
    rounded(c, 0, 0, 1400, 84, 9, "#eae9e0");
    ["#ee735d", "#f4b641", "#77ae7a"].forEach((v, i) =>
      rounded(c, 34 + i * 36, 30, 22, 22, 11, v),
    );
    rounded(c, 376, 15, 650, 54, 22, "#fffdf6");
    text(c, "rumah.example", 609, 51, "25px Arial");
  });
  sheet(770, 766, 1.575, -0.21, (c) => c.drawImage(art, 0, 0, 770, 766));
  sheet(600, 580, -1.85, 0.2, (c) => {
    text(c, "✳ Rumah", 65, 83, "bold 50px Arial");
    ["Stay a", "little", "longer."].forEach((s, i) =>
      text(c, s, 57, 253 + i * 128, "143px Georgia"),
    );
  });
  sheet(296, 80, -2.44, -1.58, (c) => button(c, 0, 0));
  const phone = put(scene, new T.Group(), 3, -0.15, 1);
  function shell(m, w, h, r, d, z) {
    const shape = new T.Shape(),
      x = w / 2 - r,
      y = h / 2 - r;
    shape.absarc(x, y, r, 0, Math.PI / 2);
    shape.absarc(-x, y, r, Math.PI / 2, Math.PI);
    shape.absarc(-x, -y, r, Math.PI, Math.PI * 1.5);
    shape.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
    put(
      phone,
      new T.Mesh(
        new T.ExtrudeGeometry(shape, {
          depth: d,
          bevelSize: 0.025,
          bevelThickness: 0.025,
          bevelSegments: 3,
        }),
        m,
      ),
      0,
      0,
      z,
    );
  }
  shell(metal, 2.04, 4.37, 0.32, 0.23, -0.13);
  shell(dark, 2, 4.32, 0.3, 0.035, 0.11);
  for (const y of [0.48, 0.92])
    block(phone, metal, -1.05, y, 0, 0.045, 0.31, 0.09);
  const mobile = face(
    phone,
    texture(600, 1320, (c) => {
      rounded(c, 0, 0, 600, 1320, 84, "#fffdf3");
      c.clip();
      text(c, "9:41", 58, 61, "bold 29px Arial");
      rounded(c, 212, 22, 176, 54, 27, "#101514");
      rounded(c, 497, 40, 47, 21, 7, "#173c31");
      text(c, "✳ Rumah", 42, 166, "bold 58px Arial");
      text(c, "☰", 507, 161, "42px Arial");
      c.drawImage(art, 0, 212, 600, 556);
      text(c, "Stay a little", 36, 898, "98px Georgia");
      text(c, "longer.", 36, 998, "98px Georgia");
      button(c, 42, 1092);
      rounded(c, 198, 1286, 204, 10, 5, "#111");
    }),
    0,
    0,
    0.18,
    1.9,
    4.19,
  );
  mobile.renderOrder = 9;
  function shine(g, w, h, z) {
    const mat = new T.MeshStandardMaterial({
      transparent: true,
      opacity: 0.115,
      metalness: 1,
      roughness: 0.18,
      depthWrite: false,
      envMapIntensity: 1.7,
    });
    const m = put(g, new T.Mesh(new T.PlaneGeometry(w, h), mat), 0, 0, z);
    m.renderOrder = 10;
    return m;
  }
  const sheen = shine(monitor, 7, 4.25, 0.16);
  shine(phone, 1.89, 4.04, 0.19);
  const shadow = texture(256, 256, (c) => {
    const grad = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "#3426168a");
    grad.addColorStop(0.44, "#48392940");
    grad.addColorStop(1, "#62422400");
    c.fillStyle = grad;
    c.fillRect(0, 0, 256, 256);
  });
  function shade(x, z, w, d) {
    const s = face(scene, shadow, x, -2.45, z, w, d);
    s.rotation.x = -Math.PI / 2;
    return s;
  }
  shade(-0.56, 0, 8, 3);
  shade(-0.56, 0, 4, 1.8);
  const phoneShadow = shade(3, 1, 3.6, 1.7);
  const alert = face(
    scene,
    texture(900, 220, (c) => {
      rounded(c, 0, 0, 900, 220, 46, "#154537");
      rounded(c, 45, 47, 126, 126, 63, "#c7eac5");
      text(c, "✓", 74, 137, "bold 76px Arial");
      text(c, "New enquiry", 214, 95, "bold 65px Arial", "#fff");
      text(c, "Two guests · 3 nights", 216, 166, "49px Arial", "#ddedda");
    }),
    -1.3,
    -1.74,
    1.6,
    4.2,
    1.03,
  );
  alert.renderOrder = 12;
  const smooth = (t, a, b) => T.MathUtils.smoothstep(t, a, b);
  let elapsed = 0,
    last = 0,
    frame = 0,
    paused = false,
    visible = false,
    px = 0,
    py = 0,
    dx = 0,
    dy = 0;
  function wake() {
    if (!frame && visible && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const old = elapsed;
    if (!paused && last)
      elapsed = Math.min(9, elapsed + Math.min(0.08, (now - last) / 1000));
    last = now;
    const t = elapsed;
    dx += (px - dx) * 0.1;
    dy += (py - dy) * 0.1;
    layers.forEach((m, i) => {
      const start = i * 0.54;
      const lift = 1 - smooth(t, start + 0.61, start + 1.75);
      m.position.z = 0.084 + i * 0.015 + (i ? 1.8 + i * 0.53 : 0) * lift;
      m.material.opacity = i ? smooth(t, start, start + 0.47) : 1;
      m.rotation.x = -0.09 * lift;
    });
    const assemble = smooth(t, 0.2, 4.25),
      travel = smooth(t, 4.1, 6.55),
      back = smooth(t, 6.7, 9),
      close = travel - back;
    // Quiet the sample headline only while it passes behind the page copy.
    if (wide)
      for (const index of [3, 4])
        layers[index].material.opacity *= 1 - smooth(close, 0.38, 0.83);
    sheen.visible = t > 4;
    const rise = smooth(t, 4.25, 5.95);
    phone.visible = rise > 0;
    phone.position.set(
      2.95 + 2.9 * (1 - rise),
      -0.21 - 1.35 * (1 - rise),
      1.15,
    );
    phone.rotation.y = -1.23 + 1.04 * rise + 0.24 * close + dx * 0.08;
    phone.rotation.z = -0.045 * back;
    phoneShadow.position.x = phone.position.x;
    phoneShadow.material.opacity = rise;
    alert.visible = t > 7.28;
    alert.scale.setScalar(0.79 + 0.21 * smooth(t, 7.28, 8));
    alert.material.opacity = smooth(t, 7.28, 7.87);
    alert.position.y = -2.15 + 0.51 * smooth(t, 7.28, 8.08);
    const aim = -0.58 + 0.54 * back + 3.45 * close;
    const angle =
      0.65 * (1 - assemble) - 0.23 * travel + 0.04 * back + dx * 0.13;
    const distance =
      (18.6 -
        6.3 * assemble -
        1.35 * close +
        1.85 * back -
        (wide ? 1.05 * assemble : 0)) *
      Math.max(1, 1.29 / camera.aspect);
    camera.position.set(
      aim + Math.sin(angle) * distance,
      1.25 + 1.8 * (1 - assemble) - 0.93 * close + dy * 0.72,
      Math.cos(angle) * distance,
    );
    camera.lookAt(aim, 0.04 + 0.18 * (1 - assemble), close * 0.84);
    // Expand the camera frustum around the original product composition.
    // The close-up crosses the column boundary while the phone stays in focus.
    camera.setViewOffset(
      host.clientWidth,
      host.clientHeight,
      -bleed.left + (wide ? host.clientWidth * 0.16 * close : 0),
      -bleed.top,
      bleed.width,
      bleed.height,
    );
    renderer.render(scene, camera);
    if (old < 9 && t === 9) finish();
    if ((!paused && t < 9) || Math.abs(px - dx) + Math.abs(py - dy) > 0.002)
      wake();
  }
  function move(e) {
    if (elapsed < 9 || e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width) * 2 - 1;
    py = ((e.clientY - r.top) / r.height) * 2 - 1;
    wake();
  }
  function reset() {
    px = py = 0;
    wake();
  }
  const hero = host.closest("header");
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", reset);
  let wide = false;
  const bleed = { left: 0, top: 0, width: 1, height: 1 };
  function layout() {
    const rect = host.getBoundingClientRect(),
      bounds = hero.getBoundingClientRect();
    wide = rect.left - bounds.left > bounds.width * 0.32;
    const margin = wide ? Math.min(rect.width * 0.98, rect.left) : rect.left;
    bleed.left = Math.floor(margin);
    bleed.top = Math.floor(
      Math.min(rect.height * 0.16, rect.top - bounds.top + 12),
    );
    bleed.width = Math.floor(
      bleed.left +
        Math.min(
          rect.width * 1.22,
          document.documentElement.clientWidth - rect.left,
        ),
    );
    bleed.height = Math.ceil(
      rect.height +
        bleed.top +
        Math.min(rect.height * 0.14, bounds.bottom - rect.bottom),
    );
    canvas.style.cssText =
      "position:absolute;left:" +
      -bleed.left +
      "px;top:" +
      -bleed.top +
      "px;width:" +
      bleed.width +
      "px;height:" +
      bleed.height +
      "px";
    if (wide)
      canvas.style.maskImage =
        "linear-gradient(90deg,transparent " +
        (bleed.left - rect.width * 0.53) +
        "px,#0002 " +
        (bleed.left - rect.width * 0.28) +
        "px,black " +
        (bleed.left + rect.width * 0.015) +
        "px)";
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        1.8,
        Math.sqrt(1900000 / (bleed.width * bleed.height)),
      ),
    );
    renderer.setSize(bleed.width, bleed.height, false);
    camera.aspect = host.clientWidth / host.clientHeight;
    wake();
  }
  const resize = new ResizeObserver(layout);
  resize.observe(hero);
  window.addEventListener("resize", layout);
  const view = new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.95;
      last = 0;
      wake();
    },
    { threshold: [0, 0.95] },
  );
  resize.observe(host);
  view.observe(host);
  document.addEventListener("visibilitychange", wake);
  host.append(canvas);
  return {
    pause(v) {
      paused = v;
      last = 0;
      wake();
    },
    replay() {
      elapsed = 0;
      last = 0;
      paused = false;
      reset();
    },
    dispose() {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", layout);
      resize.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", wake);
      cancelAnimationFrame(frame);
      canvas.remove();
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      studio.dispose();
      renderer.dispose();
    },
  };
}
