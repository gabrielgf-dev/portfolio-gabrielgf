"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const width = 480;
const height = 320;
const columns = 23;
const rows = 17;
const alphabet = "01{}[]<>/+#=abcdefghijklmnopqrstuvwxyz";
const domain = "gabrielgf.dev";
const lantern = { x: 136, y: 101 };
const towerOffsetY = 24;
type Point = { x: number; y: number };
type Palette = { matrixLight: string; domainLight: string };

const domainCells = new Map<number, string>();
const domainDirections = [
  { column: 4, row: 0, dx: 1, dy: 0 },
  { column: 1, row: 3, dx: 0, dy: 1 },
  { column: 9, row: 2, dx: 1, dy: 1 },
  { column: 21, row: 16, dx: -1, dy: 0 }
];

for (const { column, row, dx, dy } of domainDirections) {
  [...domain].forEach((character, index) => {
    domainCells.set(
      (row + index * dy) * columns + column + index * dx,
      character
    );
  });
}

const glyphs = Array.from({ length: columns * rows }, (_, index) => ({
  x: 20 + (index % columns) * 20,
  y: 18 + Math.floor(index / columns) * 18,
  isDomain: domainCells.has(index),
  character:
    domainCells.get(index) ??
    alphabet[(index * 17 + Math.floor(index / 13)) % alphabet.length]
}));

function drawScene(
  context: CanvasRenderingContext2D,
  pointer: Point | null,
  palette: Palette
) {
  context.clearRect(0, 0, width, height);
  context.font = "bold 14px monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";

  const lightY = lantern.y + towerOffsetY;
  const dx = pointer ? pointer.x - lantern.x : 0;
  const dy = pointer ? pointer.y - lightY : 0;
  const length = Math.hypot(dx, dy);
  const direction = length > 16 ? { x: dx / length, y: dy / length } : null;

  for (const { x, y, character, isDomain } of glyphs) {
    context.fillStyle = "#695462";
    context.fillText(character, x, y);
    if (!direction) continue;

    const offsetX = x - lantern.x;
    const offsetY = y - lightY;
    const forward = offsetX * direction.x + offsetY * direction.y;
    if (forward <= 0) continue;

    const sideways = Math.abs(offsetX * direction.y - offsetY * direction.x);
    const halfWidth = 13 + forward * 0.19;
    const falloff = Math.max(0, 1 - sideways / halfWidth);
    const light = falloff ** 1.2 * Math.max(0.36, 1 - forward / 530);
    if (light < 0.025) continue;

    const lightColor = isDomain ? palette.domainLight : palette.matrixLight;
    context.shadowColor = lightColor;
    context.shadowBlur = light * 8;
    context.globalAlpha = Math.min(1, light * 1.4);
    context.fillStyle = lightColor;
    context.fillText(character, x, y);
    context.globalAlpha = 1;
    context.shadowBlur = 0;
  }

  drawLighthouse(context);
}

function drawLighthouse(context: CanvasRenderingContext2D) {
  const stroke = (left: number, right: number, y: number) => {
    context.moveTo(left, y);
    context.lineTo(right, y);
  };
  const { x, y } = lantern;

  context.save();
  context.translate(0, towerOffsetY);
  context.lineCap = "round";
  context.lineWidth = 2.4;
  context.fillStyle = "#271c27e8";
  context.fill(
    new Path2D(
      "M134 61H138L160 88V109H165V125H152L170 264H102L120 125H107V109H112V88Z"
    )
  );

  context.strokeStyle = "#f2d4d9";
  context.beginPath();
  for (let step = 0; step < 5; step++) {
    const span = 1 + step * 5;
    stroke(x - span, x + span, 65 + step * 5);
  }

  stroke(109, 163, 113);
  stroke(112, 160, 119);
  for (let row = 0; row < 24; row++) {
    const level = 126 + row * 5.8;
    const span = 15 + row * 0.72;
    const left = x - span;
    const right = x + span;

    if (row >= 20) {
      stroke(left, x - 6, level);
      stroke(x + 6, right, level);
    } else if (row === 8 || row === 14) {
      stroke(left, x - 2, level);
      stroke(x + 4, right, level);
    } else {
      stroke(left, right, level);
    }
  }
  context.stroke();

  context.strokeStyle = "#ffba92";
  context.beginPath();
  stroke(x - 15, x + 15, y - 9);
  stroke(x - 16, x - 10, y);
  stroke(x - 4, x + 4, y);
  stroke(x + 10, x + 16, y);
  stroke(x - 15, x + 15, y + 7);
  context.stroke();

  context.lineWidth = 1.4;
  context.strokeStyle = "#ad7d86";
  context.beginPath();
  stroke(86, 162, 271);
  stroke(169, 189, 271);
  stroke(106, 157, 278);
  context.stroke();
  context.restore();
}

export default function Lighthouse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const theme = getComputedStyle(canvas);
    const palette = {
      matrixLight: theme.getPropertyValue("--matrix-light").trim(),
      domainLight: theme.getPropertyValue("--domain-light").trim()
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scale = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 3);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);

    let frame = 0;
    let pointer: Point | null = null;
    let touchActive = false;

    const render = () => {
      frame = 0;
      drawScene(context, pointer, palette);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const move = (event: PointerEvent) => {
      if (reducedMotion.matches || !event.isPrimary) return;
      touchActive = event.pointerType === "touch";
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * width;
      const y = ((event.clientY - rect.top) / rect.height) * height;
      pointer = { x, y };
      schedule();
    };

    const reset = () => {
      touchActive = false;
      pointer = null;
      schedule();
    };

    const leave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") reset();
    };
    const resetTouch = () => {
      if (touchActive) reset();
    };

    const body = document.body;
    const syncMatrixCut = () => {
      const rect = canvas.getBoundingClientRect();
      const top = rect.top - body.getBoundingClientRect().top;
      const topClearance = (10 / height) * rect.height;
      body.style.setProperty("--matrix-cut-top", `${top + topClearance}px`);
      body.style.setProperty("--matrix-cut-bottom", `${top + rect.height}px`);
    };

    const observer = new ResizeObserver(syncMatrixCut);
    observer.observe(body);
    const hero = canvas.parentElement;
    if (hero) observer.observe(hero);
    observer.observe(canvas);
    window.addEventListener("resize", syncMatrixCut);
    syncMatrixCut();

    render();
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", resetTouch, { passive: true });
    canvas.addEventListener("pointercancel", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncMatrixCut);
      body.style.removeProperty("--matrix-cut-top");
      body.style.removeProperty("--matrix-cut-bottom");
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", resetTouch);
      canvas.removeEventListener("pointercancel", reset);
      reducedMotion.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={styles.lighthouse}
      aria-hidden="true"
    />
  );
}
