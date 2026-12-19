"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Core.module.css";

const modes = ["Create", "Repair", "Evolve", "Blueprint"];
const logos = [
  [
    [37, 5],
    [15, 5],
    [3, 28],
    [15, 51],
    [37, 51],
    [28, 39],
    [21, 39],
    [15, 28],
    [21, 17],
    [28, 17],
  ],
  [
    [39, 13],
    [53, 28],
    [39, 43],
    [29, 33],
    [34, 28],
    [29, 23],
  ],
];
const colors = ["#a855f7", "#ff7a18"];
function drawPlate(canvas: HTMLCanvasElement, index: number, logo = false) {
  const n = 1024;
  canvas.width = n;
  canvas.height = n;
  const c = canvas.getContext("2d")!;
  const metal = c.createLinearGradient(0, 0, n, n);
  ["#514961", "#181322", "#0f0b18", "#332940", "#0c0812"].forEach((s, i) =>
    metal.addColorStop(i / 4, s),
  );
  c.fillStyle = metal;
  c.fillRect(0, 0, n, n);
  c.translate(512, 512);
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2);
    for (let j = 0; j < 52; j++) {
      const x = j * 18 - 459;
      const length = (index === 5 ? 54 : 108) + ((j * 43) % 99);
      const glow = (j * 31 + i * 3 + index) % 7 === 0;
      const warm = (j + i) % 3 === 0;
      const tint = warm ? "#FF7A18" : "#A855F7";
      c.strokeStyle = glow ? tint : "#675780";
      c.shadowColor = glow ? tint : "transparent";
      c.shadowBlur = glow ? 13 : 0;
      c.lineWidth = glow ? 3 : 1.65;
      c.beginPath();
      c.moveTo(x, 505);
      c.lineTo(x, 486 - length * 0.45);
      c.lineTo(x * 0.82, 486 - length * 0.45 - Math.abs(x * 0.18));
      c.lineTo(x * 0.82, 483 - length - Math.abs(x * 0.18));
      c.stroke();
      c.fillStyle = glow ? "#ffe9d0" : "#a597b2";
      c.beginPath();
      c.arc(x * 0.82, 483 - length - Math.abs(x * 0.18), 3, 0, 7);
      c.fill();
      c.fillRect(x - 4, 486, 8, 18);
    }
    c.shadowBlur = 0;
    for (let k = 0; k < 8; k++) {
      c.fillStyle = "#0c0914";
      c.fillRect(k * 95 - 375, 412, 74, 38);
      c.fillStyle = "#a094ab";
      for (let j = 0; j < 8; j++) c.fillRect(k * 95 - 370 + j * 9, 408, 4, 7);
      c.fillStyle = "#40384c";
      c.fillRect(k * 95 - 370, 419, 63, 2);
    }
    c.fillStyle = "#080710";
    c.beginPath();
    c.arc(457, 457, 22, 0, 7);
    c.fill();
    c.strokeStyle = "#b9a2c6";
    c.lineWidth = 4;
    c.stroke();
    c.fillStyle = "#7f6d88";
    c.fillRect(446, 455, 22, 4);
  }
  if (index === 5) {
    for (const half of [325, 310, 296, 278]) {
      c.fillStyle = metal;
      c.beginPath();
      c.roundRect(-half, -half, half * 2, half * 2, 30);
      c.fill();
      c.strokeStyle = half === 310 ? "#a855f7" : "#6a5a7f";
      c.lineWidth = half === 310 ? 6 : 2;
      c.shadowColor = "#9b46ff";
      c.shadowBlur = 20;
      c.stroke();
      c.shadowBlur = 0;
    }
    c.fillStyle = "#b8a9c8";
    c.font = "500 23px monospace";
    c.textAlign = "center";
    c.fillText("C Y B I T   /   E N G I N E E R I N G", 0, 265);
    c.rotate(-0.5);
    c.scale(9.4, 9.4);
    c.translate(-28, -28);
    logos.forEach((shape, i) => {
      c.fillStyle = colors[i];
      c.shadowColor = colors[i];
      c.shadowBlur = 55;
      c.beginPath();
      shape.forEach(([x, y]) => c.lineTo(x, y));
      c.closePath();
      c.globalAlpha = logo ? 1 : 0.74;
      c.fill();
    });
  }
}

export default function Core() {
  const root = useRef<HTMLDivElement>(null),
    mode = useRef(-1);
  const [selected, setSelected] = useState(-1);
  useEffect(() => {
    const host = root.current!,
      abort = new AbortController();
    host.querySelectorAll("canvas").forEach((c, i) => drawPlate(c, i, true));
    import("./CoreScene")
      .then(({ mount }) =>
        mount(host, () => mode.current, abort.signal, drawPlate, logos),
      )
      .catch((e) =>
        console.warn("Engineering Core running in layered Canvas mode", e),
      );
    return () => abort.abort();
  }, []);
  return (
    <div
      className={styles.core}
      data-mode={selected}
      role="group"
      aria-label="Engineering Core"
    >
      <div ref={root} className={styles.scene} aria-hidden="true">
        <div className={styles.fallback}>
          {Array.from({ length: 6 }, (_, i) => (
            <canvas key={i} />
          ))}
        </div>
      </div>
      <div className={styles.state}>Engineering Core</div>
      <div className={styles.telemetry}>
        {selected < 0 ? (
          <>
            <span>Standby</span>
            <span>Energy active</span>
          </>
        ) : (
          modes[selected]
        )}
      </div>
      <div className={styles.modes}>
        {modes.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => {
              mode.current = selected === i ? -1 : i;
              setSelected(mode.current);
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
