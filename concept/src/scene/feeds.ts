import * as THREE from "three";

export type FeedKind = "gate" | "lane" | "desk" | "hall" | "yard" | "match";

function paintPerson(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  backpack: boolean,
) {
  ctx.fillStyle = "#efe8dc";
  ctx.beginPath();
  ctx.arc(x, y, 11 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 9 * scale, y + 12 * scale, 18 * scale, 38 * scale);
  ctx.fillStyle = "#d9d0c2";
  ctx.fillRect(x - 16 * scale, y + 16 * scale, 7 * scale, 26 * scale);
  ctx.fillRect(x + 9 * scale, y + 16 * scale, 7 * scale, 26 * scale);
  if (backpack) {
    ctx.fillStyle = "#8a5a2b";
    ctx.fillRect(x + 8 * scale, y + 16 * scale, 14 * scale, 20 * scale);
  }
}

function paintScene(ctx: CanvasRenderingContext2D, kind: FeedKind, w: number, h: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, kind === "match" ? "#4a6278" : "#3d5164");
  sky.addColorStop(1, "#2a3846");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#6a7b8c";
  ctx.fillRect(0, h * 0.64, w, h * 0.36);
  ctx.fillStyle = "#556575";
  ctx.fillRect(0, h * 0.64, w, 3);

  if (kind === "gate" || kind === "match") {
    ctx.fillStyle = "#4d6348";
    ctx.fillRect(w * 0.07, h * 0.26, w * 0.2, h * 0.4);
    ctx.fillStyle = "#d5cfc3";
    ctx.fillRect(w * 0.4, h * 0.32, 10, h * 0.32);
    ctx.fillRect(w * 0.66, h * 0.32, 10, h * 0.32);
    ctx.fillRect(w * 0.4, h * 0.32, w * 0.28, 8);
    paintPerson(ctx, w * 0.54, h * 0.46, 1.15, true);
    if (kind === "match") {
      ctx.strokeStyle = "#f5c518";
      ctx.lineWidth = 5;
      ctx.strokeRect(w * 0.46, h * 0.38, 78, 108);
      ctx.fillStyle = "#f5c518";
      ctx.font = "700 22px Manrope, sans-serif";
      ctx.fillText("MAN WITH", w * 0.455, h * 0.33);
      ctx.fillText("BACKPACK", w * 0.455, h * 0.405);
    }
  } else if (kind === "lane") {
    ctx.strokeStyle = "#efe8dc";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h);
    ctx.lineTo(w * 0.4, h * 0.64);
    ctx.lineTo(w * 0.72, h * 0.64);
    ctx.lineTo(w * 0.9, h);
    ctx.stroke();
    ctx.setLineDash([16, 14]);
    ctx.beginPath();
    ctx.moveTo(w * 0.54, h);
    ctx.lineTo(w * 0.56, h * 0.64);
    ctx.stroke();
    ctx.setLineDash([]);
    paintPerson(ctx, w * 0.5, h * 0.48, 0.9, false);
  } else if (kind === "desk") {
    ctx.fillStyle = "#7a6a56";
    ctx.fillRect(w * 0.16, h * 0.58, w * 0.68, 18);
    ctx.fillStyle = "#cfc6b6";
    ctx.fillRect(w * 0.62, h * 0.42, 46, 32);
    paintPerson(ctx, w * 0.38, h * 0.42, 1, false);
  } else if (kind === "hall") {
    ctx.fillStyle = "#121820";
    ctx.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.5);
    ctx.fillStyle = "#f0d48a";
    ctx.fillRect(w * 0.34, h * 0.22, 18, 28);
    ctx.fillRect(w * 0.58, h * 0.22, 18, 28);
    paintPerson(ctx, w * 0.5, h * 0.5, 0.85, false);
  } else {
    ctx.fillStyle = "#5c6b7a";
    ctx.fillRect(w * 0.1, h * 0.38, w * 0.3, h * 0.26);
    ctx.fillRect(w * 0.58, h * 0.34, w * 0.26, h * 0.3);
    ctx.fillStyle = "#f0d48a";
    ctx.fillRect(w * 0.16, h * 0.44, 16, 18);
    ctx.fillRect(w * 0.66, h * 0.42, 16, 18);
  }

  ctx.fillStyle = "rgba(255,255,255,0.04)";
  for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
  ctx.fillStyle = "rgba(8,12,18,0.72)";
  ctx.fillRect(0, 0, w, 58);
  ctx.fillStyle = "#f5c518";
  ctx.font = "700 32px Manrope, sans-serif";
  ctx.fillText("SIMULATED", 16, 40);
  if (kind === "match") {
    ctx.strokeStyle = "#f5c518";
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillText("MATCH", w - 132, 40);
  }
}

function canvasTexture(paint: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) paint(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function makeFeedTexture(kind: FeedKind) {
  return canvasTexture((ctx, w, h) => paintScene(ctx, kind, w, h), 512, 320);
}

export function makeFacadeTexture(seed: number) {
  return canvasTexture((ctx, w, h) => {
    ctx.fillStyle = "#314152";
    ctx.fillRect(0, 0, w, h);
    for (let y = 14; y < h - 10; y += 26) {
      for (let x = 10; x < w - 8; x += 22) {
        const lit = (x * 13 + y * 7 + seed * 19) % 10 > 3;
        ctx.fillStyle = lit ? "#f0d48a" : "#1b2632";
        ctx.fillRect(x, y, 12, 15);
      }
    }
  }, 128, 256);
}

export function makeLabelTexture(lines: string[], accent = false) {
  return canvasTexture((ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = accent ? "rgba(245,197,24,0.94)" : "rgba(8,12,18,0.78)";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent ? "#0b1220" : "#f4f1ea";
    ctx.font = "700 36px Manrope, sans-serif";
    lines.forEach((line, index) => ctx.fillText(line, 22, 48 + index * 42));
  }, 640, 28 + lines.length * 46);
}

export function makeAlertTexture(kind: "phone" | "email") {
  const w = kind === "phone" ? 420 : 860;
  const h = kind === "phone" ? 860 : 540;
  return canvasTexture((ctx) => {
    ctx.fillStyle = kind === "phone" ? "#1a2330" : "#f4f1ea";
    ctx.fillRect(0, 0, w, h);
    if (kind === "phone") {
      ctx.strokeStyle = "#d5dbe3";
      ctx.lineWidth = 10;
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }
    ctx.fillStyle = "#f5c518";
    ctx.fillRect(0, 0, w, 22);
    ctx.fillStyle = kind === "phone" ? "#f5c518" : "#0b1220";
    ctx.font = "700 36px Manrope, sans-serif";
    ctx.fillText(kind === "phone" ? "PUSH" : "EMAIL", 36, 96);
    ctx.font = "700 64px Anton, Impact, sans-serif";
    ctx.fillText("MAN WITH", 36, 190);
    ctx.fillText("BACKPACK", 36, 262);
    ctx.font = "600 28px Manrope, sans-serif";
    ctx.fillStyle = kind === "phone" ? "#efe8dc" : "#3a4250";
    ctx.fillText("SIMULATED ALERT", 36, 330);
    ctx.fillText("Illustration only", 36, 372);
  }, w, h);
}
