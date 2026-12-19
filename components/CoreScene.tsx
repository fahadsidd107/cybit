"use client";
import * as T from "three";
import { createRoot, useFrame } from "@react-three/fiber";

export async function mount(
  host: HTMLDivElement,
  choice: () => number,
  signal: AbortSignal,
  drawPlate: (c: HTMLCanvasElement, i: number) => void,
  logos: number[][][],
) {
  if (signal.aborted) return;
  const view = document.createElement("canvas");
  const context = view.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const root = createRoot(view);
  const camera = new T.PerspectiveCamera(29, 1, 0.1, 65);
  camera.position.z = 16.65;
  host.appendChild(view);
  const measure = () => ({
    width: host.clientWidth,
    height: host.clientHeight,
    top: 0,
    left: 0,
  });
  signal.addEventListener(
    "abort",
    () => {
      root.unmount();
      view.remove();
    },
    { once: true },
  );
  await root.configure({
    camera,
    gl: { context, alpha: true, antialias: true },
    size: measure(),
    dpr: [1, 1.7],
    flat: true,
    frameloop: "demand",
  });
  if (signal.aborted) return;
  const rig = new T.Group(),
    assembly = new T.Group();
  rig.add(assembly);
  const bands: T.Mesh[] = [],
    faces: T.MeshBasicMaterial[] = [],
    outlines: T.LineBasicMaterial[] = [],
    mark: T.Mesh[] = [];
  const gl = context;
  const light = new T.DirectionalLight("#f0d7ff", 3.2);
  light.position.set(-3, 4, 6);
  const rim = new T.PointLight("#9333ea", 42, 12);
  rim.position.set(1, -2, 2);
  rig.add(light, rim, new T.AmbientLight("#fff5ff", 1.55));
  const plates: import("three").Group[] = [];
  const textures: import("three").Texture[] = [];
  function material(color: string) {
    return new T.MeshBasicMaterial({ color, toneMapped: false });
  }
  const bronze = material("#ff7a18"),
    violet = material("#a855f7");
  const shell = new T.MeshStandardMaterial({
    color: "#302638",
    roughness: 0.36,
    metalness: 0.48,
  });
  const pin = new T.MeshStandardMaterial({
    color: "#d2bda6",
    roughness: 0.28,
    metalness: 0.56,
  });
  const glow = document.createElement("canvas");
  glow.width = glow.height = 128;
  const g = glow.getContext("2d")!,
    grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "white");
  grad.addColorStop(0.14, "#ffffffaa");
  grad.addColorStop(0.52, "#ffffff20");
  grad.addColorStop(1, "#ffffff00");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const glowMap = new T.CanvasTexture(glow);
  textures.push(glowMap);
  for (let level = 0; level < 6; level++) {
    const group = new T.Group();
    plates.push(group);
    assembly.add(group);
    const size = [5.05, 4.84, 4.57, 4.31, 4.04, 3.76][level],
      r = size / 2;
    const shape = new T.Shape();
    const corners = [
      [-r + 0.17, -r],
      [r - 0.17, -r],
      [r, -r + 0.17],
      [r, r - 0.17],
      [r - 0.17, r],
      [-r + 0.17, r],
      [-r, r - 0.17],
      [-r, -r + 0.17],
    ];
    corners.forEach(([x, y], i) =>
      i ? shape.lineTo(x, y) : shape.moveTo(x, y),
    );
    shape.closePath();
    const slab = new T.ExtrudeGeometry(shape, {
      depth: level === 5 ? 0.235 : 0.16,
      bevelSegments: 2,
      bevelThickness: 0.028,
      bevelSize: 0.028,
    });
    const skin = document.createElement("canvas");
    drawPlate(skin, level);
    const map = new T.CanvasTexture(skin);
    textures.push(map);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = Math.min(
      4,
      gl.getParameter(
        gl.getExtension("EXT_texture_filter_anisotropic")
          ?.MAX_TEXTURE_MAX_ANISOTROPY_EXT ?? gl.MAX_TEXTURE_SIZE,
      ),
    );
    const uv = slab.attributes.uv;
    for (let k = 0; k < uv.count; k++)
      uv.setXY(k, uv.getX(k) / size + 0.5, uv.getY(k) / size + 0.5);
    const face = new T.MeshBasicMaterial({ map, toneMapped: false });
    faces.push(face);
    group.add(new T.Mesh(slab, [face, shell]));
    const lines = new T.LineSegments(
      new T.EdgesGeometry(slab, 28),
      new T.LineBasicMaterial({
        color: "#c084fc",
        transparent: true,
        opacity: 0.76,
      }),
    );
    group.add(lines);
    outlines.push(lines.material);
    const border = new T.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelSize: 0.035,
      bevelThickness: 0.005,
      bevelSegments: 1,
    });
    const band = new T.Mesh(border, level === 2 ? bronze : violet);
    band.position.z = 0.06;
    group.add(band);
    bands.push(band);
    const pins = new T.InstancedMesh(
      new T.BoxGeometry(0.042, 0.132, 0.092),
      pin,
      4 * 39,
    );
    for (let side = 0; side < 4; side++)
      for (let j = 0; j < 39; j++) {
        const mat = new T.Matrix4().makeRotationZ((side * Math.PI) / 2);
        mat.multiply(
          new T.Matrix4().makeTranslation(
            ((j - 19) * (size - 0.54)) / 39,
            r + 0.032,
            0.143,
          ),
        );
        pins.setMatrixAt(side * 39 + j, mat);
      }
    group.add(pins);
    if (level === 5)
      logos.forEach((poly, i) => {
        const symbol = new T.Shape(
          poly.map(
            ([x, y]) => new T.Vector2((x - 28) * 0.0345, (28 - y) * 0.0345),
          ),
        );
        const logo = new T.Mesh(
          new T.ExtrudeGeometry(symbol, {
            depth: 0.095,
            bevelSize: 0.011,
            bevelThickness: 0.01,
            bevelSegments: 2,
          }),
          [
            material(i ? "#FF7A18" : "#A855F7"),
            material(i ? "#ae4007" : "#7122aa"),
          ],
        );
        logo.position.z = 0.265;
        logo.rotation.z = 0.5;
        group.add(logo);
        mark.push(logo);
      });
  }
  const modules = new T.Group();
  plates[3].add(modules);
  for (let i = 0; i < 4; i++) {
    const side = new T.Group();
    side.rotation.z = (i * Math.PI) / 2;
    const node = new T.Mesh(new T.BoxGeometry(0.61, 0.61, 0.16), shell);
    node.position.set(0, 2.73, 0.36);
    side.add(node);
    const inset = new T.Mesh(
      new T.BoxGeometry(0.43, 0.43, 0.018),
      i % 2 ? bronze : violet,
    );
    inset.position.set(0, 2.73, 0.45);
    side.add(inset);
    const wire = new T.Mesh(
      new T.BoxGeometry(0.048, 0.78, 0.045),
      i % 2 ? bronze : violet,
    );
    wire.position.set(0, 2.25, 0.36);
    side.add(wire);
    modules.add(side);
  }
  // Light packets share their coordinate system with the rail that carries them.
  function halo(color: string, diameter: number) {
    const light = new T.Sprite(
      new T.SpriteMaterial({
        map: glowMap,
        color,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      }),
    );
    light.scale.setScalar(diameter);
    return light;
  }
  const rings = [
    [-0.19, 0.33, 4.14, 0.91],
    [0.54, -0.22, 4.35, 0.86],
    [-0.74, -0.13, 3.98, 0.96],
  ].map(([x, y, radius, ratio], i) => {
    const orbit = new T.Group();
    const points = Array.from({ length: 193 }, (_, k) => {
      const a = (k * Math.PI) / 96;
      return new T.Vector3(
        radius * Math.cos(a),
        radius * ratio * Math.sin(a),
        0,
      );
    });
    const rail = new T.Line(
      new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({
        color: "#a855f7",
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      }),
    );
    orbit.add(rail);
    const head = new T.Mesh(new T.SphereGeometry(0.041, 10, 8), bronze);
    head.add(halo("#ff7a18", 0.49));
    const afterglow = new T.Line(
      new T.BufferGeometry().setFromPoints(points.slice(0, 7)),
      new T.LineBasicMaterial({
        color: "#ff9a3d",
        transparent: true,
        opacity: 0.85,
      }),
    );
    orbit.add(head, afterglow);
    orbit.rotation.set(x, y, i * 0.93);
    assembly.add(orbit);
    return { head, orbit, rail, afterglow, radius, ratio, x, y };
  });
  // Each via bridges a pair of adjacent dies, so the feed follows their separation.
  const bridges = plates.slice(0, -1).map((plate, i) => {
    const feed = new T.Group();
    plate.add(feed);
    const vias = new T.InstancedMesh(
      new T.CylinderGeometry(0.013, 0.013, 1, 6).rotateX(Math.PI / 2),
      new T.MeshBasicMaterial({
        color: "#a855f7",
        transparent: true,
        opacity: 0.56,
      }),
      16,
    );
    const signals: T.Sprite[] = [];
    for (let k = 0; k < 16; k++) {
      const side = k % 4;
      const u = (Math.floor(k / 4) - 1.5) * 0.8,
        v = 1.81 - i * 0.115;
      const transform = new T.Matrix4()
        .makeRotationZ((side * Math.PI) / 2)
        .multiply(new T.Matrix4().makeTranslation(u, v, 0.5));
      vias.setMatrixAt(k, transform);
      if (k % 3 === 0) {
        const flash = halo((k + i) % 2 ? "#ff7a18" : "#c084fc", 0.28);
        flash.position.setFromMatrixPosition(transform);
        signals.push(flash);
        feed.add(flash);
      }
    }
    feed.add(vias);
    return { feed, vias, signals };
  });
  const badge = halo("#a855f7", 1.9);
  badge.position.set(-0.35, 0, 0.269);
  plates[5].add(badge);
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  let targetX = 0,
    targetY = 0,
    targetEnergy = 0,
    dx = 0,
    dy = 0,
    energy = 0,
    spread = 0.715;
  let previous = -1,
    changed = 0,
    visible = true,
    lost = false,
    elapsedTime = 0,
    last = 0,
    frame = 0;
  const clear = () => {
    targetX = targetY = targetEnergy = 0;
    host.parentElement?.setAttribute("data-active", "false");
  };
  function pointer(e: PointerEvent) {
    const bounds = host.getBoundingClientRect();
    const x = ((e.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((e.clientY - bounds.top) / bounds.height) * 2 - 1;
    const distance = Math.hypot(x, y);
    targetEnergy = T.MathUtils.smoothstep(1 - distance, 0.05, 0.52);
    const weight = 1 - T.MathUtils.smoothstep(distance, 0.9, 2.4);
    targetX = T.MathUtils.clamp(x, -1, 1) * weight;
    targetY = T.MathUtils.clamp(y, -1, 1) * weight;
    host.parentElement?.setAttribute("data-active", String(targetEnergy > 0.1));
  }
  assembly.rotation.set(-0.97, 0.23, -0.55);
  function Engine() {
    useFrame(() => {
      if (lost || signal.aborted) return;
      const now = performance.now();
      const reduced =
        quiet.matches || document.documentElement.dataset.motion === "minimal";
      const dt = Math.min(0.09, (now - last) / 1000);
      last = now;
      if (!reduced) elapsedTime += dt;
      const t = elapsedTime,
        mode = choice(),
        blueprint = mode === 3;
      if (previous !== mode) {
        previous = mode;
        changed = t;
      }
      const age = reduced ? 10 : t - changed;
      const approach = (a: number, b: number) =>
        reduced ? b : T.MathUtils.damp(a, b, 6.6, dt);
      dx = approach(dx, reduced ? 0 : targetX);
      dy = approach(dy, reduced ? 0 : targetY);
      energy = approach(energy, targetEnergy);
      // Preserve the projected clearance above the mode bar as layers move apart.
      const narrow = host.clientWidth < 480;
      const extension = Math.max(0, spread - 0.74);
      camera.position.z = approach(
        camera.position.z,
        16.9 + extension * 5 + (narrow ? 0.68 : 0),
      );
      camera.position.x = dx * 0.68;
      camera.position.y = -dy * 0.54;
      camera.lookAt(0, 0, 0);
      assembly.rotation.x = approach(
        assembly.rotation.x,
        -1.025 + 0.085 * dy - (blueprint ? 0.08 : 0),
      );
      assembly.rotation.y = approach(assembly.rotation.y, 0.205 + 0.14 * dx);
      assembly.rotation.z = approach(
        assembly.rotation.z,
        -0.55 + dx * 0.115 + 0.022 * Math.sin(t * 0.66),
      );
      assembly.position.y = 0.39 + 0.036 * Math.sin(t * 1.35);
      spread = approach(
        spread,
        0.777 +
          0.068 * energy +
          (mode === 2 ? 0.128 : blueprint ? 0.065 : mode === 0 ? -0.158 : 0) +
          (reduced ? 0 : Math.min(0.075, scrollY / 2700)),
      );
      const broken =
        mode === 1 ? 1 - T.MathUtils.smoothstep(age, 0.46, 1.58) : 0;
      const created = mode === 0 ? T.MathUtils.smoothstep(age, 0.1, 1.25) : 1;
      plates.forEach((plate, i) => {
        const loose =
          mode === 0
            ? 1 - T.MathUtils.smoothstep(age, i * 0.11, 0.69 + i * 0.11)
            : 0;
        plate.position.z = (i - 2.5) * (spread + loose * 0.118);
        plate.position.x =
          (i % 2 ? 1 : -1) * 0.52 * loose + (i === 3 ? 0.67 * broken : 0);
        plate.rotation.z =
          (i % 2 ? 1 : -1) * 0.11 * loose + (i === 3 ? 0.12 * broken : 0);
        bands[i].visible = !blueprint;
        faces[i].wireframe = blueprint && i !== 5;
        outlines[i].opacity = blueprint ? 1 : 0.59 + 0.33 * energy;
        faces[i].color.setScalar(
          (i === 3 ? 1 - broken * 0.75 : 1) * (0.88 + energy * 0.12),
        );
      });
      shell.wireframe = blueprint;
      modules.visible = mode === 2;
      modules.children.forEach((part, i) =>
        part.scale.setScalar(
          Math.max(
            0.001,
            T.MathUtils.smoothstep(age, i * 0.13, 0.68 + i * 0.13),
          ),
        ),
      );
      bridges.forEach(({ feed, vias, signals }, i) => {
        feed.visible =
          ((i !== 2 && i !== 3) || broken < 0.14) && created > 0.18 + i * 0.105;
        feed.scale.z = plates[i + 1].position.z - plates[i].position.z;
        vias.material.opacity = blueprint
          ? 0.98
          : 0.45 + energy * 0.31 + (mode === 2 ? 0.17 : 0);
        signals.forEach((s, j) => {
          s.position.z = (t * (1.12 + 0.55 * energy) + j * 0.17 + i * 0.12) % 1;
          s.material.opacity = (j % 2 ? 0.58 : 1) * (0.6 + energy * 0.4);
        });
      });
      rim.intensity =
        (1 - broken * 0.8) * (22 + energy * 27 + 3 * Math.sin(t * 1.35));
      badge.material.opacity =
        (0.28 + 0.37 * energy + (mode === 0 ? 0.12 : 0)) *
        created *
        (1 - broken);
      mark.forEach((part) => {
        part.position.z = 0.265 + 0.048 * energy;
        part.scale.z = 0.22 + created * 0.78 + 0.35 * energy;
      });
      rings.forEach(
        ({ head, orbit, rail, afterglow, radius, ratio, x, y }, i) => {
          orbit.rotation.x = x + 0.09 * dy + 0.05 * Math.sin(t * 0.31 + i);
          orbit.rotation.y = y + 0.12 * dx;
          rail.material.opacity =
            (blueprint ? 0.66 : 0.32 + energy * 0.23) *
            (i === 1 ? 1 - broken : 1);
          const angle = (i % 2 ? -1 : 1) * t * (0.33 + i * 0.084) + i * 2.15;
          const trace = afterglow.geometry.attributes.position;
          for (let j = 0; j < trace.count; j++) {
            const a = angle - (i % 2 ? -1 : 1) * 0.014 * j;
            trace.setXYZ(
              j,
              radius * Math.cos(a),
              radius * ratio * Math.sin(a),
              0,
            );
          }
          trace.needsUpdate = true;
          afterglow.frustumCulled = false;
          head.position.fromBufferAttribute(trace, 0);
          head.visible = afterglow.visible =
            created > 0.45 && (!broken || i !== 1);
        },
      );
      if (host.dataset.ready !== "true") host.dataset.ready = "true";
    });
    return <primitive object={rig} />;
  }
  const store = root.render(<Engine />);
  const resize = new ResizeObserver(() =>
    store.getState().setSize(host.clientWidth, host.clientHeight, 0, 0),
  );
  resize.observe(host);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  viewport.observe(host);
  let requested = 0;
  const tick = (timestamp: number) => {
    frame = requestAnimationFrame(tick);
    if (!visible || lost || document.hidden || timestamp - requested < 24)
      return;
    if (
      (quiet.matches ||
        document.documentElement.dataset.motion === "minimal") &&
      previous === choice() &&
      energy === targetEnergy &&
      timestamp - requested < 500
    )
      return;
    requested = timestamp;
    store.getState().invalidate();
  };
  frame = requestAnimationFrame(tick);
  window.addEventListener("pointermove", pointer, { passive: true, signal });
  window.addEventListener("blur", clear, { signal });
  document.documentElement.addEventListener("pointerleave", clear, { signal });
  window.addEventListener("scroll", clear, { passive: true, signal });
  view.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      host.dataset.ready = "false";
      lost = view.hidden = true;
    },
    { signal, passive: false },
  );
  view.addEventListener(
    "webglcontextrestored",
    () => {
      lost = view.hidden = false;
      store.getState().invalidate();
    },
    { signal },
  );
  signal.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.disconnect();
      rig.traverse((object) => {
        if (
          object instanceof T.Mesh ||
          object instanceof T.Line ||
          object instanceof T.Sprite
        ) {
          if (!(object instanceof T.Sprite)) object.geometry.dispose();
          for (const m of [object.material].flat()) m.dispose();
          if (object instanceof T.InstancedMesh) object.dispose();
        }
      });
      textures.forEach((texture) => texture.dispose());
    },
    { once: true },
  );
}
