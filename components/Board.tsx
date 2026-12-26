"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";

type Point = { x: number; y: number };
type Junction = Point & {
  links: Trace[];
  chip: number;
  heat: number;
  warm: boolean;
};
type Trace = { from: Junction; to: Junction; points: Point[]; length: number };
type Pulse = {
  path: Trace;
  distance: number;
  hops: number;
  warm: boolean;
  strength: number;
  interactive: boolean;
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const cell = 55;

function circuit(width: number, height: number) {
  let seed = 7193;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const nodes: Junction[] = [];
  const edges: Trace[] = [];
  const columns = Math.ceil(width / cell) + 3;
  for (let row = 0; row < Math.ceil(height / cell) + 3; row++) {
    for (let col = 0; col < columns; col++) {
      const n: Junction = {
        x: (col - 0.65) * cell + Math.round(rand() * 27),
        y: (row - 0.65) * cell + Math.round(rand() * 27),
        links: [],
        // Staggered packages leave routing space and keep even the corners live.
        chip: rand() < 0.235 ? 12 + Math.round(rand() ** 1.7 * 14) : 0,
        heat: 0,
        warm: false,
      };
      function wire(b: Junction, vertical: boolean) {
        const dx = n.x - b.x,
          dy = n.y - b.y;
        const turn = Math.max(
          0,
          (vertical ? dy - Math.abs(dx) : dx - Math.abs(dy)) *
            (0.2 + 0.6 * rand()),
        );
        const a = vertical
          ? { x: b.x, y: b.y + turn }
          : { x: b.x + turn, y: b.y };
        const c = vertical
          ? { x: n.x, y: a.y + Math.abs(dx) }
          : { x: a.x + Math.abs(dy), y: n.y };
        const length = turn + distance(a, c) + distance(c, n);
        const edge = { from: b, to: n, points: [b, a, c, n], length };
        edges.push(edge);
        b.links.push(edge);
        n.links.push({ from: n, to: b, length, points: [n, c, a, b] });
      }
      if (col && (!row || rand() < 0.85)) wire(nodes[nodes.length - 1], false);
      if (row && (!n.links.length || rand() < 0.83))
        wire(nodes[nodes.length - columns], true);
      nodes.push(n);
    }
  }
  return { nodes, edges, columns };
}

function packageAt(
  ctx: CanvasRenderingContext2D,
  node: Junction,
  light: boolean,
  active = false,
) {
  const { x, y, chip: size, warm } = node;
  const color = active
    ? warm
      ? "#ff9a3d"
      : "#c084fc"
    : light
      ? "#775599"
      : "#9975c8";
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = active ? 1 : 0.8;
  if (!size) {
    ctx.beginPath();
    ctx.arc(0, 0, 1.45, 0, Math.PI * 2);
    ctx.stroke();
    if (active) {
      ctx.fillStyle = color;
      ctx.fill();
    }
  } else {
    const r = size / 2;
    const metal = ctx.createLinearGradient(-r, -r, r, r);
    metal.addColorStop(0, light ? "#f5f0ff" : "#594f63");
    metal.addColorStop(0.24, light ? "#e4ddee" : "#211e29");
    metal.addColorStop(1, light ? "#d2c8dc" : "#07060b");
    ctx.fillStyle = metal;
    ctx.fillRect(-r + 1, -r + 2, size, size);
    ctx.fillStyle = metal;
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    // Let the housing cast the bloom once. Pins stay crisp at small sizes.
    ctx.shadowBlur = 0;
    if (active) {
      ctx.fillStyle = warm ? "#ff7a1870" : "#9333ea99";
      ctx.fillRect(-size / 2 + 3, -size / 2 + 3, size - 6, size - 6);
      ctx.fillStyle = warm ? "#ff9a3d" : "#c084fc";
      for (let j = -size / 2 + 5; j < size / 2 - 5; j += 3)
        ctx.fillRect(j, -size / 2 + 5, 1, size - 10);
    }
    ctx.strokeRect(-size / 2 + 4, -size / 2 + 4, size - 8, size - 8);
    ctx.fillStyle = color;
    for (let i = 0; i < 4; i++) {
      for (let j = 3; j < size - 1; j += 3)
        ctx.fillRect(-size / 2 + j, size / 2 + 1, 1.15, 4 + (i % 2));
      ctx.rotate(Math.PI / 2);
    }
    ctx.fillRect(-size / 2 + 6, -size / 2 + 6, 2, 2);
  }
  ctx.restore();
}

// Distance along a routed copper trace, including its diagonal bends.
function sample(path: Trace, d: number) {
  for (let i = 1; i < path.points.length; i++) {
    const a = path.points[i - 1],
      b = path.points[i],
      len = distance(a, b);
    if (len && d <= len)
      return {
        x: a.x + ((b.x - a.x) * d) / len,
        y: a.y + ((b.y - a.y) * d) / len,
      };
    d -= len;
  }
  return path.to;
}

// The GPU layer renders copper reflections. The connected pulse simulation
// remains available on the independent Canvas surface after context loss.
function reflections(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  const textures: WebGLTexture[] = [];
  function dispose() {
    gl!.useProgram(null);
    textures.forEach((texture) => gl!.deleteTexture(texture));
    gl!.deleteProgram(program);
  }
  try {
    const compile = (kind: number, source: string) => {
      const shader = gl.createShader(kind)!;
      try {
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw Error(gl.getShaderInfoLog(shader) || "Shader compile failure");
        gl.attachShader(program, shader);
      } finally {
        gl.deleteShader(shader);
      }
    };
    compile(
      gl.VERTEX_SHADER,
      `#version 300 es
    out vec2 uv;
    void main(){
      vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      uv=vec2(p.x,1.-p.y);
      gl_Position=vec4(p*2.-1.,0.,1.);
    }`,
    );
    compile(
      gl.FRAGMENT_SHADER,
      `#version 300 es
    precision highp float;
    uniform sampler2D copper,protection;
    uniform vec4 pointer;
    uniform vec2 size;
    uniform float light,reach;
    in vec2 uv;
    out vec4 result;
    void main(){
      vec4 trace=texture(copper,uv);
      float scrim=texture(protection,uv).a;
      vec2 p=uv*size;
      float radius=(1.-smoothstep(8.,reach,distance(pointer.xy,p)))*pointer.z;
      float wave=pow(.5+.5*cos(p.x*.018+p.y*.012-pointer.w),8.);
      vec2 drift=clamp((pointer.xy/size-.5)*5.,-2.,2.)*pointer.z;
      float buried=texture(copper,uv*1.41+(.037+drift/size)).a;
      trace.a=max(trace.a,buried*(.14+.15*radius));
      float intensity=.044+.019*wave+radius*(.68+.25*wave);
      vec3 color=mix(trace.rgb,vec3(.753,.518,.988),radius*(1.-light));
      float luminance=dot(color,vec3(.2126,.7152,.0722));
      float dazzle=mix(luminance,1.-luminance,light)*intensity;
      result=vec4(color,trace.a*intensity*(1.-min(.97,scrim*(1.+dazzle*.32))));
    }`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program) || "Shader link failure");
    gl.useProgram(program);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const pointer = uniform("pointer"),
      size = uniform("size"),
      light = uniform("light"),
      reach = uniform("reach");
    ["copper", "protection"].forEach((name, i) => {
      const texture = gl.createTexture();
      if (!texture) throw Error("Unable to allocate circuit texture");
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(uniform(name), i);
    });
    return {
      upload(index: number, source: HTMLCanvasElement) {
        gl.activeTexture(gl.TEXTURE0 + index);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          source,
        );
      },
      draw(
        p: Point,
        gain: number,
        time: number,
        w: number,
        h: number,
        day: boolean,
        radius: number,
      ) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform4f(pointer, p.x, p.y, gain, time);
        gl.uniform2f(size, w, h);
        gl.uniform1f(light, day ? 1 : 0);
        gl.uniform1f(reach, radius);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}

function mount(canvas: HTMLCanvasElement, surface: HTMLCanvasElement) {
  let gpu: ReturnType<typeof reflections> = null;
  function restore() {
    try {
      gpu = reflections(surface);
    } catch (error) {
      console.warn(
        "Reflections unavailable, continuing Canvas circuitry",
        error,
      );
    }
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas 2D unavailable");
  const base = document.createElement("canvas"),
    bounds = document.createElement("canvas"),
    mask = document.createElement("canvas");
  const copper = base.getContext("2d")!,
    boxes2d = bounds.getContext("2d")!,
    shade = mask.getContext("2d")!;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let light = false,
    dpr = 1,
    width = 0,
    height = 0;
  let graph = circuit(1, 1),
    pulses: Pulse[] = [];
  let dirty = true,
    frame = 0,
    last = 0,
    emit = 0,
    moved = 0,
    inside = false;
  const aim = { x: -400, y: -400 },
    pointer = { ...aim };
  let activity = 0,
    sequence = 0;
  let radius = 210;
  let branches = 0,
    lastStats = -Infinity,
    zones = 0;
  // The text mask only stores broad, soft gradients. Keep its GPU upload small.
  const scale = 0.5;
  function resize() {
    radius = Math.min(
      240,
      Math.max(160, Number(document.documentElement.dataset.radius) || 210),
    );
    width = innerWidth;
    height = innerHeight;
    dpr = Math.min(devicePixelRatio, 1.6);
    light = document.documentElement.dataset.theme === "light";
    surface.width = Math.floor(width * dpr);
    surface.height = Math.floor(height * dpr);
    for (const c of [base, canvas]) {
      c.width = Math.floor(width * dpr);
      c.height = Math.floor(height * dpr);
      c.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    for (const c of [bounds, mask]) {
      c.width = Math.ceil(width * scale);
      c.height = Math.ceil(height * scale);
    }
    boxes2d.setTransform(scale, 0, 0, scale, 0, 0);
    graph = circuit(width, height);
    pulses = [];
    dirty = true;
    copper.strokeStyle = light ? "#694093" : "#9866d5";
    graph.edges.forEach(({ points }, i) => {
      const vertical = points[0].x === points[1].x;
      for (let lane = 0; lane < 2 + (i % 3); lane++) {
        copper.lineWidth = lane ? 0.72 : 1;
        copper.globalAlpha = lane ? 0.66 : 0.95;
        copper.beginPath();
        points.forEach(({ x, y }) =>
          copper.lineTo(
            x + (vertical ? lane * 2.8 : 0),
            y + (vertical ? 0 : lane * 2.8),
          ),
        );
        copper.stroke();
        if (lane === 1 && i % 3 === 0) {
          const a = points[1];
          copper.fillStyle = light ? "#6d28d9" : "#c084fc";
          copper.fillRect(a.x + 2, a.y + 2, vertical ? 2 : 5, vertical ? 5 : 2);
          copper.fillRect(a.x + 5, a.y + 5, vertical ? 2 : 5, vertical ? 5 : 2);
        }
      }
    });
    copper.globalAlpha = 1;
    graph.nodes.forEach((n) => packageAt(copper, n, light));
    gpu?.upload(0, base);
  }
  function protect() {
    dirty = false;
    zones = 0;
    boxes2d.clearRect(0, 0, width, height);
    boxes2d.fillStyle = "#000";
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    const range = document.createRange();
    while (walker.nextNode()) {
      const text = walker.currentNode,
        el = text.parentElement;
      if (
        !el ||
        !text.nodeValue?.trim() ||
        el.matches("script,style,noscript,option") ||
        el.closest(".ticker,header")
      )
        continue;
      range.selectNodeContents(text);
      for (const r of Array.from(range.getClientRects())) {
        if (
          !r.width ||
          r.bottom < 0 ||
          r.top > height ||
          r.right < 0 ||
          r.left > width
        )
          continue;
        // Gradient glyphs have lower peak contrast than the white display face.
        // Use the glyph run, never the full width of its enclosing section.
        boxes2d.globalAlpha = el.closest("h1 em")
          ? 0.89
          : el.closest("h1")
            ? 0.5
            : el.closest("h2,h3,h4")
              ? 0.64
              : el.closest("p,li") && r.height > 17
                ? 0.78
                : 0.91;
        boxes2d.fillRect(r.left - 9, r.top - 6, r.width + 18, r.height + 12);
        zones++;
      }
    }
    // These are scrolling bands. Avoid stale masks when the ticker moves.
    for (const band of document.querySelectorAll("header,.ticker")) {
      const r = band.getBoundingClientRect();
      if (r.bottom < 0 || r.top > height) continue;
      boxes2d.globalAlpha = 0.68;
      boxes2d.fillRect(r.left, r.top, r.width, r.height);
    }
    shade.clearRect(0, 0, mask.width, mask.height);
    shade.filter = "blur(2px)";
    shade.drawImage(bounds, 0, 0);
  }
  function spawn(
    n: Junction,
    warm: boolean,
    strength: number,
    interactive = false,
  ) {
    n.heat = Math.max(n.heat, strength);
    n.warm = warm;
    const links = n.links;
    links.forEach((path, i) => {
      if (pulses.length < 50)
        pulses.push({
          path,
          distance: 0,
          hops: interactive ? 5 : 2,
          warm: i % 2 ? !warm : warm,
          strength,
          interactive,
        });
    });
  }
  function schedule() {
    if (!frame && !document.hidden && !controller.signal.aborted)
      frame = requestAnimationFrame(paint);
  }
  function paint(now: number) {
    frame = 0;
    if (document.hidden || controller.signal.aborted) return;
    if (canvas.style.visibility === "hidden") {
      if (dirty) {
        protect();
        gpu?.upload(1, mask);
        canvas.dataset.zones = String(zones);
      }
      return;
    }
    schedule();
    const quiet =
      media.matches || document.documentElement.dataset.motion === "minimal";
    if (now - last < (quiet ? 150 : 24)) return;
    const dt = Math.min(quiet ? 0.16 : 0.08, (now - last) / 1000);
    last = now;
    if (dpr !== Math.min(devicePixelRatio, 1.6)) resize();
    if (dirty) {
      protect();
      gpu?.upload(1, mask);
    }
    const active = inside;
    activity += ((active ? 1 : 0) - activity) * Math.min(1, dt * 6);
    pointer.x += (aim.x - pointer.x) * Math.min(1, dt * 16);
    pointer.y += (aim.y - pointer.y) * Math.min(1, dt * 16);
    ctx!.clearRect(0, 0, width, height);
    ctx!.globalAlpha = light ? 0.065 : 0.052;
    if (gpu)
      gpu.draw(
        pointer,
        activity,
        quiet ? 0 : (now * 0.00078) % (Math.PI * 2),
        width,
        height,
        light,
        radius,
      );
    else ctx!.drawImage(base, 0, 0, width, height);
    if (activity > 0.015) {
      const { x, y } = pointer;
      const g = ctx!.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, light ? "#9333ea0b" : "#9333ea0b");
      g.addColorStop(1, "#9333ea00");
      ctx!.globalAlpha = activity;
      ctx!.fillStyle = g;
      ctx!.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      const sources: Junction[] = [];
      const row = Math.floor(y / cell),
        col = Math.floor(x / cell);
      let closest: Junction | undefined,
        near = Infinity;
      for (let j = row - 4; j <= row + 5; j++)
        for (let i = col - 4; i <= col + 5; i++) {
          const n = graph.nodes[j * graph.columns + i];
          if (!n) continue;
          const d = distance(pointer, n);
          if (d < near) {
            closest = n;
            near = d;
          }
          if (d >= radius) continue;
          if (n.chip && d < radius * 0.54 && n.links.length) sources.push(n);
          const gain = (1 - (d / radius) ** 2) ** 2 * activity;
          ctx!.globalAlpha = gain * 0.63;
          ctx!.strokeStyle = light ? "#6d28d9" : "#c084fc";
          for (const e of n.links) {
            ctx!.beginPath();
            e.points.forEach((p) => ctx!.lineTo(p.x, p.y));
            ctx!.stroke();
          }
          if (n.chip) n.heat = Math.max(n.heat, Math.sqrt(gain) * activity);
        }
      if (closest && active && now - emit > (now - moved < 200 ? 185 : 740)) {
        emit = now;
        const priorCount = pulses.length;
        spawn(closest, ++sequence % 2 === 0, 1, true);
        const fast = distance(pointer, aim) > 34;
        if (!quiet && sources.length) {
          const source = sources[sequence % sources.length];
          if (source !== closest) spawn(source, sequence % 2 !== 0, 0.92, true);
          if (fast && sources.length > 2)
            spawn(sources[(sequence + 2) % sources.length], true, 0.84, true);
        }
        if (!quiet && pulses.length > priorCount)
          window.dispatchEvent(new Event("cybit-pulse"));
      }
    }
    ctx!.save();
    ctx!.lineCap = "round";
    ctx!.lineJoin = "round";
    let activeCurrents = 0,
      hotChips = 0,
      peak = 0;
    if (!quiet) {
      const next: Pulse[] = [];
      for (const p of pulses) {
        const { path, warm, strength } = p;
        const speed = 187 + (Math.abs(path.from.x * 7 + path.from.y * 3) % 85);
        const length = 36 + speed * 0.1 + (path.length % 18);
        p.distance += dt * speed;
        const color = warm ? "#ff7a18" : "#a855f7";
        const tail = Math.max(0, p.distance - length);
        const head = Math.min(path.length, p.distance);
        const tip = sample(path, head);
        if (head > tail) {
          if (p.interactive) activeCurrents++;
          const start = sample(path, tail);
          const gradient = ctx!.createLinearGradient(
            start.x,
            start.y,
            tip.x,
            tip.y,
          );
          gradient.addColorStop(0, color + "00");
          gradient.addColorStop(0.72, color);
          gradient.addColorStop(1, warm ? "#ff9a3d" : "#c084fc");
          ctx!.beginPath();
          ctx!.moveTo(start.x, start.y);
          // Include every bend so the moving signal stays on its copper trace.
          let travelled = 0;
          for (let i = 1; i < path.points.length - 1; i++) {
            const point = path.points[i];
            travelled += distance(path.points[i - 1], point);
            if (travelled > tail && travelled < head)
              ctx!.lineTo(point.x, point.y);
          }
          ctx!.lineTo(tip.x, tip.y);
          ctx!.strokeStyle = gradient;
          ctx!.shadowColor = color;
          ctx!.shadowBlur = 3 * dpr;
          ctx!.lineWidth = 1.55;
          ctx!.globalAlpha =
            strength *
            clamp((path.length - tail) / Math.min(length, path.length));
          ctx!.stroke();
          ctx!.shadowBlur = 0;
        }
        if (p.distance < path.length) {
          // Upper bound of the current composited tip brightness. Avoid GPU
          // readbacks on every frame, including on the Canvas fallback.
          peak = Math.max(peak, strength * (light ? 0.76 : warm ? 0.92 : 0.86));
          ctx!.globalAlpha = strength;
          ctx!.fillStyle = light
            ? warm
              ? "#bc5100"
              : "#6d28d9"
            : warm
              ? "#ffe9b8"
              : "#ebd3ff";
          ctx!.beginPath();
          if (strength > 0.86 && !light) ctx!.fillStyle = "#fff";
          ctx!.arc(tip.x, tip.y, 1.55, 0, 7);
          ctx!.fill();
        } else if (p.hops >= 0) {
          path.to.heat = Math.max(strength, path.to.heat);
          path.to.warm = warm;
          if (p.hops > 0) {
            const options = path.to.links.filter((e) => e.to !== path.from);
            const fanout = p.hops === 5 || (path.to.chip && p.hops > 1) ? 2 : 1;
            for (let k = 0; k < Math.min(options.length, fanout); k++) {
              if (next.length < 55) {
                if (k && p.interactive) branches++;
                next.push({
                  path: options[(sequence + k) % options.length],
                  distance: p.distance - path.length,
                  hops: p.hops - 1,
                  strength: strength * 0.84,
                  warm: k ? !warm : warm,
                  interactive: p.interactive,
                });
              }
            }
          }
          p.hops = -1;
        }
        if (p.distance < path.length + length) next.push(p);
      }
      pulses = next;
    } else pulses = [];
    for (const n of graph.nodes) {
      if (n.heat < 0.02) continue;
      if (
        n.chip &&
        n.heat > 0.22 &&
        n.x >= 0 &&
        n.x <= width &&
        n.y >= 0 &&
        n.y <= height
      )
        hotChips++;
      ctx!.globalAlpha = clamp(n.heat);
      ctx!.shadowBlur = (n.chip ? 6 : 2) * dpr;
      ctx!.shadowColor = n.warm ? "#ff7a18" : "#a855f7";
      packageAt(ctx!, n, light, true);
      n.heat *= Math.exp(-dt * 2.7);
    }
    ctx!.restore();
    ctx!.globalAlpha = 1;
    ctx!.globalCompositeOperation = "destination-out";
    ctx!.drawImage(mask, 0, 0, width, height);
    // Boost attenuation only in protected glyph runs. Clear areas retain
    // the full electrical highlights. No opaque elements are layered on text.
    const protection = activity * 0.22 + peak * 0.25;
    if (protection > 0.01) {
      ctx!.globalAlpha = protection;
      ctx!.drawImage(mask, 0, 0, width, height);
      ctx!.globalAlpha = 1;
    }
    ctx!.globalCompositeOperation = "source-over";
    if (now - lastStats >= 125) {
      lastStats = now;
      canvas.dataset.branches = String(branches);
      canvas.dataset.hotChips = String(hotChips);
      canvas.dataset.currents = String(activeCurrents);
      canvas.dataset.protection = protection.toFixed(3);
      canvas.dataset.zones = String(zones);
    }
  }
  const controller = new AbortController();
  const opts = { passive: true, signal: controller.signal };
  // Mask only the two decorative canvases. The processor has its own scene.
  function localize() {
    const hero = document.querySelector(".hero")?.getBoundingClientRect();
    const belowHero = hero && aim.y >= hero.bottom;
    const visible =
      inside &&
      (!hero ||
        belowHero ||
        (aim.y >= hero.top && aim.x >= hero.left && aim.x < hero.right));
    if (visible) schedule();
    else if (frame || activity) {
      cancelAnimationFrame(frame);
      frame = 0;
      activity = 0;
      pulses = [];
      graph.nodes.forEach((node) => {
        node.heat = 0;
      });
      canvas.dataset.currents = "0";
      canvas.dataset.hotChips = "0";
      lastStats = -Infinity;
    }
    const maskImage = `radial-gradient(circle at ${aim.x}px ${aim.y}px, black ${radius * 0.72}px, transparent ${radius * 1.35}px)`;
    for (const layer of [surface, canvas]) {
      layer.style.visibility = visible ? "visible" : "hidden";
      layer.style.maskImage = maskImage;
      layer.style.clipPath = belowHero
        ? `inset(${Math.max(0, hero.bottom)}px 0 0)`
        : "none";
    }
  }
  function move(e: PointerEvent) {
    if (e.pointerType === "touch") return leave();
    if (activity < 0.04) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    aim.x = e.clientX;
    aim.y = e.clientY;
    inside = true;
    localize();
    moved = performance.now();
  }
  const leave = () => {
    inside = false;
    moved = 0;
    localize();
  };
  window.addEventListener("pointermove", move, opts);
  window.addEventListener("pointerdown", move, opts);
  document.documentElement.addEventListener("pointerleave", leave, opts);
  window.addEventListener("blur", leave, opts);
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) leave();
      else schedule();
    },
    opts,
  );
  window.addEventListener("resize", resize, opts);
  window.addEventListener("resize", localize, opts);
  window.addEventListener(
    "scroll",
    () => {
      dirty = true;
      localize();
    },
    opts,
  );
  const invalidate = () => {
    dirty = true;
    if (!canvas.dataset.zones) schedule();
  };
  document.fonts.addEventListener("loadingdone", invalidate, opts);
  const changes = new MutationObserver(invalidate);
  changes.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["class", "open", "hidden"],
  });
  const theme = new MutationObserver(resize);
  theme.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-radius"],
  });
  const boxes = new ResizeObserver(invalidate);
  boxes.observe(document.body);
  surface.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      gpu = null;
      surface.hidden = true;
    },
    { signal: controller.signal },
  );
  surface.addEventListener(
    "webglcontextrestored",
    () => {
      restore();
      resize();
      surface.hidden = !gpu;
    },
    opts,
  );
  canvas.addEventListener("contextrestored", resize, opts);
  function cleanup() {
    cancelAnimationFrame(frame);
    controller.abort();
    gpu?.dispose();
    changes.disconnect();
    theme.disconnect();
    boxes.disconnect();
    for (const buffer of [base, bounds, mask, canvas, surface])
      buffer.width = 0;
  }
  try {
    restore();
    resize();
    schedule();
    return cleanup;
  } catch (error) {
    cleanup();
    throw error;
  }
}

const desktop = "(min-width: 801px) and (hover: hover) and (pointer: fine)";
function subscribe(notify: () => void) {
  const media = matchMedia(desktop);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export default function Board() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => matchMedia(desktop).matches,
    () => false,
  );
  return enabled ? <DesktopBoard /> : null;
}

function DesktopBoard() {
  const ref = useRef<HTMLCanvasElement>(null),
    surface = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    try {
      return mount(ref.current!, surface.current!);
    } catch (error) {
      console.error("Circuit renderer could not initialize", error);
    }
  }, []);
  const style = {
    position: "fixed",
    inset: 0,
    width: "100%",
    height: "100%",
    zIndex: -1,
    visibility: "hidden",
    pointerEvents: "none",
  } as const;
  return (
    <>
      <canvas
        aria-hidden="true"
        ref={surface}
        data-reflections=""
        style={style}
      />
      <canvas aria-hidden="true" ref={ref} data-circuit="" style={style} />
    </>
  );
}
