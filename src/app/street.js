import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function street(host, initial) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: false,
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 2.25, 0.1, 80);
  world.background = new T.Color("#ffe3bf");
  world.fog = new T.FogExp2("#ffe3bf", 0.029);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const sun = new T.DirectionalLight("#fff2d3", 2.45);
  sun.position.set(-6, 10, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -12,
    right: 12,
    top: 8,
    bottom: -8,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.025;
  world.add(sun, new T.HemisphereLight("#fff9ef", "#ffcfb3", 1.85));
  const cream = "#fff1cf",
    teal = "#116458",
    ink = "#183639",
    orange = "#fc5020",
    glass = "#25646c";
  const materials = new Map(),
    geometry = new Map();
  function part(parent, shape, color, x, y, z) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({ color, roughness: 0.46 }),
      );
    const m = new T.Mesh(shape, materials.get(color));
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function group(parent, x, y, z) {
    const g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  function box(g, c, x, y, z, w, h, d, r = 0.045) {
    const key = [w, h, d, r].join();
    if (!geometry.has(key))
      geometry.set(
        key,
        r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      );
    return part(g, geometry.get(key), c, x, y, z);
  }
  const ball = new T.SphereGeometry(1, 16, 12);
  function oval(g, c, x, y, z, w, h, d) {
    const m = part(g, ball, c, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function sign(g, text, w, y, z) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff6df";
    ctx.font = "bold 65px Arial";
    ctx.textAlign = "center";
    ctx.fillText(text, 256, 72);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, (w * 96) / 512),
      new T.MeshBasicMaterial({ map, transparent: true }),
    );
    m.position.set(0, y, z);
    g.add(m);
  }
  box(world, "#f4cd99", 0, -0.2, -2, 60, 0.35, 30, 0);
  box(world, "#374e52", 0, -0.05, 1.5, 50, 0.1, 3, 0);
  for (let i = -13; i <= 13; i++)
    box(world, cream, i * 1.18, 0.008, 2.29, 0.62, 0.015, 0.075, 0);
  for (let i = -13; i <= 13; i++) {
    box(world, cream, i * 1.2, 0.03, -0.15, 1.18, 0.14, 0.29);
    oval(
      world,
      i % 2 ? "#85af93" : "#538d80",
      i * 2,
      -1,
      -9 - (i % 3),
      3.2,
      4 + Math.sin(i * 4),
      3,
    );
  }
  for (const x of [-10, -8, -2.15, 1.45, 7.9, 9.6]) {
    const g = group(world, x, 0, -1.6);
    box(g, "#875238", 0, 1, 0, 0.18, 2, 0.18);
    oval(g, teal, 0, 2, 0, 0.57, 1.06, 0.57);
    oval(g, "#79ab58", 0.32, 1.65, 0.22, 0.43, 0.68, 0.42);
    oval(g, "#99bf68", -0.35, 0.35, 0.49, 0.56, 0.38, 0.47);
  }
  for (const shop of [false, true]) {
    const g = group(world, shop ? 4.7 : -4.7, 0, -2.35);
    box(g, shop ? "#ffb875" : cream, 0, 1.64, 0, 4, 3.3, 3, 0.12);
    box(g, teal, 0, 3.31, 0, 4.22, 0.22, 3.24);
    box(g, shop ? glass : ink, 0, 1.17, 1.51, 3.48, 2.34, 0.12);
    box(g, teal, 0, 2.83, 1.54, 3.52, 0.63, 0.19);
    sign(g, shop ? "SHOP" : "WAREHOUSE", 3.15, 2.83, 1.65);
    if (shop) {
      for (let j = -4; j <= 4; j++) {
        box(
          g,
          j % 2 ? cream : orange,
          j * 0.425,
          2.37,
          1.92,
          0.43,
          0.14,
          1.05,
        ).rotation.x = 0.32;
        box(
          g,
          j % 2 ? cream : orange,
          j * 0.425,
          2.12,
          2.39,
          0.43,
          0.32,
          0.14,
          0.07,
        );
      }
      for (const x of [-1.6, -0.64, 0.64, 1.6])
        box(g, cream, x, 1, 1.6, 0.08, 2, 0.1);
    } else {
      for (let j = 0; j < 3; j++)
        box(g, "#8bada8", 0, 2.24 - j * 0.16, 1.64, 3.52, 0.145, 0.19);
      for (const x of [-1.89, 1.89])
        box(g, orange, x, 0.45, 1.94, 0.14, 0.94, 0.14);
    }
  }
  function parcel(x, y, z) {
    const g = group(world, x, y, z);
    box(g, "#ec9142", 0, 0, 0, 0.59, 0.55, 0.55);
    box(g, "#ffe199", 0, 0, 0, 0.12, 0.56, 0.56, 0.01);
    box(g, cream, 0.15, 0.06, 0.282, 0.18, 0.13, 0.01, 0);
    return g;
  }
  for (let i = 0; i < 3; i++) parcel(-5.9 + i * 0.65, 0.28, -0.54);
  const goods = Array.from({ length: 6 }, () => parcel(0, 0, 0));
  const van = group(world, 0, 0, 1.1);
  box(van, ink, 0, 0.4, 0, 3, 0.26, 1.18);
  box(van, orange, -0.51, 1.13, 0, 2.12, 1.41, 1.34, 0.12);
  box(van, cream, 1, 0.78, 0, 1.02, 0.68, 1.27, 0.14);
  box(van, glass, 0.91, 1.23, 0, 0.85, 0.66, 1.21, 0.12);
  box(van, cream, 0.89, 1.58, 0, 1, 0.15, 1.29, 0.075);
  box(van, cream, 1.48, 0.5, 0, 0.19, 0.17, 1.37);
  for (const z of [-0.44, 0.44])
    box(van, "#fff1a1", 1.5, 0.82, z, 0.05, 0.19, 0.26);
  box(van, cream, -0.58, 1.17, 0.683, 0.97, 0.13, 0.04);
  for (const i of [-1, 1])
    box(
      van,
      cream,
      -0.22,
      1.17 + i * 0.15,
      0.684,
      0.48,
      0.135,
      0.05,
    ).rotation.z = -i * 0.78;
  const wheels = [];
  for (const x of [-1.03, 1])
    for (const z of [-0.6, 0.6]) {
      const wheel = group(van, x, 0.326, z);
      wheels.push(wheel);
      for (const [r, c] of [
        [0.33, "#172730"],
        [0.18, cream],
        [0.09, teal],
      ]) {
        part(
          wheel,
          new T.CylinderGeometry(r, r, 0.32 - r * 0.4, 24),
          c,
          0,
          0,
          0,
        ).rotation.x = Math.PI / 2;
      }
      box(wheel, ink, 0, 0.045, 0.15, 0.04, 0.09, 0.02);
    }
  let phase = initial,
    target = initial,
    frame,
    last = 0,
    visible = true,
    px = 0,
    py = 0,
    dx = 0,
    dy = 0;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  function ease(x) {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  }
  function track(values) {
    const i = Math.min(2, Math.floor(phase));
    return T.MathUtils.lerp(values[i], values[i + 1], ease(phase - i));
  }
  function draw(now) {
    frame = 0;
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    phase = Math.min(target, phase + dt * 0.82);
    dx += (px - dx) * 0.12;
    dy += (py - dy) * 0.12;
    const x =
      -1.45 +
      3.48 * ease((phase - 1) / 0.72) +
      11 * ease((phase - 2.38) / 0.62);
    van.position.x = x;
    wheels.forEach((w) => (w.rotation.z = -x / 0.33));
    goods.forEach((g, i) => {
      const from = i < 2,
        offset = i % 2;
      const load = ease((phase - 0.08 - offset * 0.18) / 0.58),
        unload = ease((phase - 1.66 - offset * 0.09) / 0.25);
      const ship = ease((phase - 2 - i * 0.035) / 0.22);
      const shelf = 4.36 + offset * 0.65,
        level = 0.29 + Math.floor(((i + 4) % 6) / 2) * 0.56;
      const carry = from ? load - unload : 0;
      g.position.set(
        T.MathUtils.lerp(
          T.MathUtils.lerp(shelf, -4 + offset * 0.64, from ? 1 - unload : 0),
          x - 0.83 + offset * 0.64,
          carry + ship,
        ),
        T.MathUtils.lerp(from && phase < 1 ? 0.29 : level, 1.53, carry + ship) +
          1.88 * Math.sin(Math.PI * (carry + ship)),
        -0.48 + 1.58 * (carry + ship),
      );
      g.scale.setScalar(1 - 0.98 * Math.pow(carry + ship, 5));
    });
    const focus = track([-3.45, -3.1, 3.52, 5.15]);
    camera.position.set(
      focus + track([4, 1.8, -2.9, 3]) + dx,
      track([4.6, 3, 3.65, 5]) + dy,
      track([11, 9.4, 10, 11]),
    );
    camera.lookAt(focus, 1.28, 0);
    renderer.render(world, camera);
    if (phase < target || Math.abs(dx - px) + Math.abs(dy - py) > 0.002) wake();
  }
  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  observer.observe(host);
  const resize = new ResizeObserver(() => {
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(1.7, devicePixelRatio));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    wake();
  });
  resize.observe(host);
  function move(e) {
    const r = host.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width - 0.5) * 1.25;
    py = ((e.clientY - r.top) / r.height - 0.5) * 0.65;
    wake();
  }
  function reset() {
    px = py = 0;
    wake();
  }
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  host.append(canvas);
  wake();
  return {
    advance(n) {
      if (n < target) phase = n;
      target = n;
      wake();
    },
    dispose() {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      canvas.remove();
      world.traverse((m) => {
        if (m.isMesh) {
          m.geometry.dispose();
          m.material.map?.dispose();
          m.material.dispose();
        }
      });
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
