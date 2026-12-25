import * as THREE from "three";

/**
 * Printed page textures, drawn in Canvas so the notebook carries real type
 * instead of vague grey bars. Both pages are deliberately restrained: the
 * hero copy sits above them, so this is atmosphere, not a poster.
 */

const INK = "#29343B";
const INK_SOFT = "rgba(41, 52, 59, 0.72)";
const INK_FAINT = "rgba(41, 52, 59, 0.34)";
const INK_BLUE = "rgba(74, 98, 112, 0.72)";
const PAPER = "#F7F6F1";

function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawPaperBase(ctx, width, height, random) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, width, height);

  // A quiet vertical light gradient: the studio key light falls from the top.
  const light = ctx.createLinearGradient(0, 0, 0, height);
  light.addColorStop(0, "rgba(255, 255, 255, 0.35)");
  light.addColorStop(0.55, "rgba(255, 255, 255, 0.02)");
  light.addColorStop(1, "rgba(213, 210, 200, 0.16)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  // Fibres.
  for (let i = 0; i < 5200; i += 1) {
    const x = random() * width;
    const y = random() * height;
    const alpha = 0.015 + random() * 0.035;
    ctx.fillStyle = random() > 0.5 ? `rgba(41,52,59,${alpha})` : `rgba(255,255,255,${alpha * 2})`;
    ctx.fillRect(x, y, random() > 0.85 ? 2.2 : 1, 1);
  }

  // A few longer fibres, barely there.
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 90; i += 1) {
    const x = random() * width;
    const y = random() * height;
    const len = 8 + random() * 34;
    ctx.strokeStyle = `rgba(41,52,59,${0.02 + random() * 0.02})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (random() - 0.5) * 2);
    ctx.stroke();
  }
}

function drawHeader(ctx, width, margin, pageNumber, label) {
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.font = '400 22px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillStyle = "rgba(41, 52, 59, 0.5)";
  ctx.fillText(label, width - margin, margin + 12);

  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.font = '400 18px "Cormorant Garamond Variable", serif';
  ctx.letterSpacing = "3px";
  ctx.fillStyle = "rgba(41, 52, 59, 0.42)";
  ctx.fillText(`QALAM / ${String(pageNumber).padStart(2, "0")}`, margin, margin + 12);

  ctx.strokeStyle = "rgba(41, 52, 59, 0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(margin, margin + 34);
  ctx.lineTo(width - margin, margin + 34);
  ctx.stroke();
  ctx.restore();
}

function drawInkUnderline(ctx, x, y, width, random) {
  ctx.save();
  ctx.strokeStyle = INK_BLUE;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  const steps = 7;
  for (let i = 0; i <= steps; i += 1) {
    const px = x + (width / steps) * i;
    const py = y + Math.sin(i * 1.7 + random() * 0.6) * 2.2 + (random() - 0.5) * 1.6;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function drawRightPage(ctx, width, height, random) {
  const margin = 92;
  drawHeader(ctx, width, margin, 12, "دفتر العمل");
  ctx.save();
  ctx.direction = "rtl";

  // Wordmark, printed rather than overlaid.
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(41, 52, 59, 0.9)";
  ctx.font = '400 168px "Amiri", serif';
  ctx.fillText("قَلَم", width - margin, margin + 210);

  ctx.font = '400 25px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillStyle = "rgba(41, 52, 59, 0.48)";
  ctx.fillText("أكاديمي · تحريري · بصري", width - margin, margin + 252);

  ctx.fillStyle = INK;
  ctx.font = '400 48px "Amiri", serif';
  ctx.fillText("الفكرة تبدأ بحبرٍ على ورق.", width - margin, margin + 352);

  drawInkUnderline(ctx, width - margin - 408, margin + 372, 408, random);

  // Body copy.
  ctx.textAlign = "right";
  ctx.font = '400 27px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillStyle = INK_SOFT;
  const paragraphs = [
    "نكتب لنفهم ما نفكّر به، ثم نعيد الكتابة حتى يفهمه القارئ. بين المسودّة الأولى والنسخة النهائية، مساحة من الصبر والتنظيم.",
    "البنية قبل الجملة: عنوان واضح، فكرة واحدة في كل فقرة، ومرجع لا يُترك للذاكرة.",
  ];
  let y = margin + 432;
  for (const paragraph of paragraphs) {
    const lines = wrapLines(ctx, paragraph, 660);
    for (const line of lines) {
      ctx.fillText(line, width - margin, y);
      y += 48;
    }
    y += 26;
  }

  // Margin note.
  const noteY = y + 32;
  ctx.strokeStyle = "rgba(74, 98, 112, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width - margin, noteY - 24);
  ctx.lineTo(width - margin, noteY + 54);
  ctx.stroke();
  ctx.textAlign = "right";
  ctx.fillStyle = INK_BLUE;
  ctx.font = '400 24px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("الوضوح: أن يقول النصّ ما يقصده، لا أكثر.", width - margin - 26, noteY);

  // Footer.
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(41, 52, 59, 0.38)";
  ctx.font = '400 20px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("نموذج توضيحي", width - margin, height - margin + 18);
  ctx.textAlign = "left";
  ctx.font = '400 22px "Cormorant Garamond Variable", serif';
  ctx.fillText("12", margin, height - margin + 18);
  ctx.restore();
}

function drawLeftPage(ctx, width, height, random) {
  const margin = 92;
  drawHeader(ctx, width, margin, 11, "مساحة للفكرة");
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "right";

  ctx.fillStyle = INK;
  ctx.font = '400 54px "Amiri", serif';
  ctx.fillText("مساحة للفكرة", width - margin, margin + 196);

  ctx.fillStyle = INK_SOFT;
  ctx.font = '400 26px "IBM Plex Sans Arabic", sans-serif';
  let y = margin + 266;
  const copy =
    "قبل أن تصبح الجملة واضحة، تحتاج مساحة تسع التجربة والتصحيح. الورق ليس وعاءً محايداً؛ إنه مكان للتفكير.";
  for (const line of wrapLines(ctx, copy, 610)) {
    ctx.fillText(line, width - margin, y);
    y += 46;
  }

  // A small thinking diagram: paper → pen → ink.
  const cx = width / 2;
  const cy = height * 0.63;
  const nodes = [
    { x: cx + 150, y: cy, label: "الورق" },
    { x: cx, y: cy + 54, label: "القلم" },
    { x: cx - 150, y: cy, label: "الحبر" },
  ];
  ctx.strokeStyle = "rgba(41, 52, 59, 0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  ctx.lineTo(nodes[1].x, nodes[1].y);
  ctx.lineTo(nodes[2].x, nodes[2].y);
  ctx.stroke();

  for (const node of nodes) {
    ctx.beginPath();
    ctx.arc(node.x, node.y, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#718895";
    ctx.fill();
    ctx.font = '400 23px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillStyle = "rgba(41, 52, 59, 0.55)";
    ctx.textAlign = "center";
    ctx.fillText(node.label, node.x, node.y + 34);
  }
  ctx.textAlign = "right";

  // Centered epigraph, set in the display face.
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(41, 52, 59, 0.68)";
  ctx.font = '400 34px "Amiri", serif';
  ctx.fillText("الورق يعرف كيف ينتظر.", cx, height * 0.82);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(41, 52, 59, 0.38)";
  ctx.font = '400 20px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("QALAM — دفتر الأفكار", width - margin, height - margin + 18);
  ctx.restore();
}

export function createPageTexture({ side = "right", anisotropy = 4 } = {}) {
  const width = 1024;
  const height = 1448;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const random = mulberry32(side === "right" ? 20260212 : 11072026);
    drawPaperBase(ctx, width, height, random);
    if (side === "right") drawRightPage(ctx, width, height, random);
    else drawLeftPage(ctx, width, height, random);
  };

  draw();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      draw();
      texture.needsUpdate = true;
    });
  }

  return texture;
}
