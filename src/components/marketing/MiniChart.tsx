import { useEffect, useRef } from "react";

type ChartVariant =
  | "growth"
  | "pie"
  | "bars"
  | "area"
  | "scatter"
  | "steps"
  | "ring"
  | "candlestick"
  | "radar"
  | "treemap"
  | "streamgraph"
  | "bubble"
  | "gauge"
  | "heatmap"
  | "grouped"
  | "ripple";

type MiniChartProps = {
  variant: ChartVariant;
  className?: string;
};

const BRAND = { r: 153, g: 104, b: 77 };

function drawGrowth(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Upward trending line with gentle wave
  ctx.beginPath();
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.4)`;
  ctx.lineWidth = 2;
  for (let x = 0; x <= w; x += 2) {
    const p = x / w;
    const base = h * 0.82 - p * h * 0.55;
    const wave = Math.sin(p * 5 + t * 0.025) * h * 0.04;
    const y = base + wave;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Fill below
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`);
  grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0)`);
  ctx.fillStyle = grad;
  ctx.fill();

  // Second line
  ctx.beginPath();
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.2)`;
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= w; x += 2) {
    const p = x / w;
    const base = h * 0.88 - p * h * 0.35;
    const wave = Math.sin(p * 4 + t * 0.02 + 1.5) * h * 0.03;
    const y = base + wave;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function drawPie(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.36;
  const slices = [0.35, 0.25, 0.22, 0.18];
  let angle = -Math.PI / 2 + t * 0.005;

  for (let i = 0; i < slices.length; i++) {
    const sliceAngle = slices[i]! * Math.PI * 2;
    const opacity = 0.15 + i * 0.08;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${opacity})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.06)`;
    ctx.lineWidth = 2;
    ctx.stroke();
    angle += sliceAngle;
  }

  // Inner cutout
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255, 255, 255, 0.9)`;
  ctx.fill();
}

function drawBars(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const barCount = 7;
  const gap = w * 0.08;
  const barW = (w - gap * (barCount + 1)) / barCount;
  const heights = [0.4, 0.55, 0.48, 0.72, 0.6, 0.82, 0.68];

  for (let i = 0; i < barCount; i++) {
    const x = gap + i * (barW + gap);
    const targetH = heights[i]! * h * 0.75;
    const wave = Math.sin(t * 0.02 + i * 0.8) * h * 0.03;
    const barH = targetH + wave;
    const y = h - barH;

    const grad = ctx.createLinearGradient(x, y, x, h);
    grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`);
    grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [3, 3, 0, 0]);
    ctx.fill();
  }
}

function drawArea(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Stacked area chart - two layers
  const layers = [
    { base: 0.7, amp: 0.2, speed: 0.022, opacity: 0.2 },
    { base: 0.82, amp: 0.12, speed: 0.016, opacity: 0.12 },
  ];

  for (const layer of layers) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const p = x / w;
      const y =
        h * layer.base -
        p * h * layer.amp +
        Math.sin(p * 6 + t * layer.speed) * h * 0.04;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${layer.opacity})`;
    ctx.fill();
  }
}

function drawScatter(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Scatter plot with trend line
  const points = [
    [0.1, 0.75],
    [0.18, 0.68],
    [0.25, 0.62],
    [0.3, 0.7],
    [0.38, 0.55],
    [0.42, 0.58],
    [0.5, 0.48],
    [0.58, 0.45],
    [0.62, 0.5],
    [0.7, 0.38],
    [0.75, 0.42],
    [0.82, 0.32],
    [0.88, 0.28],
    [0.92, 0.35],
  ] as const;

  // Trend line
  ctx.beginPath();
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.15)`;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.moveTo(w * 0.05, h * 0.78);
  ctx.lineTo(w * 0.95, h * 0.25);
  ctx.stroke();
  ctx.setLineDash([]);

  // Points
  for (const [px, py] of points) {
    const wave = Math.sin(t * 0.025 + px * 10) * 3;
    ctx.beginPath();
    ctx.arc(w * px, h * py + wave, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`;
    ctx.fill();
  }
}

function drawSteps(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Step chart - like a waterfall
  const steps = [0.85, 0.72, 0.65, 0.58, 0.48, 0.42, 0.35, 0.28];
  const stepW = w / steps.length;

  ctx.beginPath();
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.35)`;
  ctx.lineWidth = 2;

  for (let i = 0; i < steps.length; i++) {
    const x = i * stepW;
    const wave = Math.sin(t * 0.02 + i) * h * 0.015;
    const y = h * steps[i]! + wave;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
    ctx.lineTo(x + stepW, y);
  }
  ctx.stroke();

  // Fill below
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`);
  grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0)`);
  ctx.fillStyle = grad;
  ctx.fill();
}

function drawRing(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.35;
  const lineW = r * 0.18;

  // Background ring
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`;
  ctx.lineWidth = lineW;
  ctx.stroke();

  // Multiple arcs at different progress levels
  const arcs = [
    { progress: 0.72, opacity: 0.25, offset: 0 },
    { progress: 0.45, opacity: 0.12, offset: Math.PI * 0.8 },
  ];

  for (const arc of arcs) {
    const wobble = Math.sin(t * 0.015 + arc.offset) * 0.04;
    const p = arc.progress + wobble;
    ctx.beginPath();
    ctx.arc(
      cx,
      cy,
      r,
      -Math.PI / 2 + arc.offset + t * 0.004,
      -Math.PI / 2 + arc.offset + t * 0.004 + Math.PI * 2 * p,
    );
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${arc.opacity})`;
    ctx.lineWidth = lineW;
    ctx.lineCap = "round";
    ctx.stroke();
  }
  ctx.lineCap = "butt";
}

function drawCandlestick(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const count = 9;
  const gap = w * 0.06;
  const candleW = (w - gap * (count + 1)) / count;
  // open, close, high, low (as fraction of h, 0=top)
  const candles = [
    [0.6, 0.5, 0.4, 0.7],
    [0.5, 0.55, 0.38, 0.62],
    [0.55, 0.42, 0.35, 0.6],
    [0.42, 0.48, 0.32, 0.55],
    [0.48, 0.35, 0.28, 0.52],
    [0.35, 0.4, 0.25, 0.48],
    [0.4, 0.3, 0.22, 0.45],
    [0.3, 0.35, 0.2, 0.42],
    [0.35, 0.25, 0.18, 0.38],
  ];

  for (let i = 0; i < count; i++) {
    const x = gap + i * (candleW + gap);
    const cx = x + candleW / 2;
    const [open, close, high, low] = candles[i]!;
    const wave = Math.sin(t * 0.02 + i * 0.7) * h * 0.015;

    const isUp = close! < open!;
    const bodyTop = Math.min(open!, close!) * h + wave;
    const bodyBot = Math.max(open!, close!) * h + wave;
    const wickTop = high! * h + wave;
    const wickBot = low! * h + wave;

    // Wick
    ctx.beginPath();
    ctx.moveTo(cx, wickTop);
    ctx.lineTo(cx, wickBot);
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.2)`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Body
    ctx.beginPath();
    ctx.roundRect(x, bodyTop, candleW, bodyBot - bodyTop, 1.5);
    ctx.fillStyle = isUp
      ? `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`
      : `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`;
    ctx.fill();
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.2)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.38;
  const sides = 6;
  const angleStep = (Math.PI * 2) / sides;

  // Grid rings
  for (let ring = 1; ring <= 3; ring++) {
    const rr = (r * ring) / 3;
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const a = i * angleStep - Math.PI / 2;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Spokes
  for (let i = 0; i < sides; i++) {
    const a = i * angleStep - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.06)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Data polygon
  const values = [0.85, 0.6, 0.75, 0.9, 0.5, 0.7];
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = i * angleStep - Math.PI / 2;
    const wave = Math.sin(t * 0.018 + i * 1.2) * 0.06;
    const v = values[i]! + wave;
    const x = cx + Math.cos(a) * r * v;
    const y = cy + Math.sin(a) * r * v;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.35)`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Data points
  for (let i = 0; i < sides; i++) {
    const a = i * angleStep - Math.PI / 2;
    const wave = Math.sin(t * 0.018 + i * 1.2) * 0.06;
    const v = values[i]! + wave;
    ctx.beginPath();
    ctx.arc(
      cx + Math.cos(a) * r * v,
      cy + Math.sin(a) * r * v,
      2.5,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.35)`;
    ctx.fill();
  }
}

function drawTreemap(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const pad = w * 0.04;
  const iw = w - pad * 2;
  const ih = h - pad * 2;

  // Simple treemap layout: top row 60%, bottom row 40%
  const topH = ih * 0.55;
  const botH = ih * 0.45;
  const gap = 3;

  const rects = [
    // Top row
    { x: pad, y: pad, w: iw * 0.55 - gap, h: topH - gap, op: 0.25 },
    { x: pad + iw * 0.55, y: pad, w: iw * 0.45, h: topH - gap, op: 0.18 },
    // Bottom row
    { x: pad, y: pad + topH, w: iw * 0.35 - gap, h: botH, op: 0.12 },
    { x: pad + iw * 0.35, y: pad + topH, w: iw * 0.35 - gap, h: botH, op: 0.2 },
    { x: pad + iw * 0.7, y: pad + topH, w: iw * 0.3, h: botH, op: 0.15 },
  ];

  for (let i = 0; i < rects.length; i++) {
    const r = rects[i]!;
    const pulse = Math.sin(t * 0.045 + i * 1.3) * 0.07;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 4);
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${r.op + pulse})`;
    ctx.fill();
  }
}

function drawStreamgraph(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const layers = [
    { thickness: 0.15, freq: 3, phase: 0, speed: 0.008, opacity: 0.22 },
    { thickness: 0.12, freq: 4, phase: 1.5, speed: 0.006, opacity: 0.15 },
    { thickness: 0.1, freq: 5, phase: 3, speed: 0.005, opacity: 0.1 },
  ];

  const mid = h * 0.5;

  for (const layer of layers) {
    // Upper edge
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const p = x / w;
      const wave =
        Math.sin(p * layer.freq + t * layer.speed + layer.phase) *
        h *
        layer.thickness;
      const drift = Math.sin(p * 2 + t * 0.004) * h * 0.03;
      const y = mid - Math.abs(wave) + drift;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    // Lower edge (reverse)
    for (let x = w; x >= 0; x -= 2) {
      const p = x / w;
      const wave =
        Math.sin(p * layer.freq + t * layer.speed + layer.phase) *
        h *
        layer.thickness;
      const drift = Math.sin(p * 2 + t * 0.004) * h * 0.03;
      const y = mid + Math.abs(wave) + drift;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${layer.opacity})`;
    ctx.fill();
  }
}

function drawBubble(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const bubbles = [
    { x: 0.2, y: 0.6, r: 0.12, phase: 0 },
    { x: 0.45, y: 0.4, r: 0.16, phase: 1.2 },
    { x: 0.7, y: 0.55, r: 0.1, phase: 2.5 },
    { x: 0.35, y: 0.75, r: 0.08, phase: 3.8 },
    { x: 0.8, y: 0.35, r: 0.13, phase: 0.7 },
    { x: 0.55, y: 0.65, r: 0.07, phase: 4.2 },
    { x: 0.15, y: 0.35, r: 0.09, phase: 2.0 },
    { x: 0.65, y: 0.25, r: 0.06, phase: 5.0 },
    { x: 0.9, y: 0.7, r: 0.08, phase: 1.8 },
  ];

  for (const b of bubbles) {
    const scale = 1 + Math.sin(t * 0.02 + b.phase) * 0.12;
    const dy = Math.sin(t * 0.015 + b.phase * 2) * h * 0.02;
    const radius = Math.min(w, h) * b.r * scale;

    const grad = ctx.createRadialGradient(
      w * b.x,
      h * b.y + dy,
      0,
      w * b.x,
      h * b.y + dy,
      radius,
    );
    grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.2)`);
    grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.04)`);

    ctx.beginPath();
    ctx.arc(w * b.x, h * b.y + dy, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle border
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawGauge(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2;
  const cy = h * 0.58;
  const r = Math.min(w, h) * 0.4;
  const lineW = r * 0.14;
  const startAngle = Math.PI * 0.8;
  const endAngle = Math.PI * 2.2;
  const totalAngle = endAngle - startAngle;

  // Background arc
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, endAngle);
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`;
  ctx.lineWidth = lineW;
  ctx.lineCap = "round";
  ctx.stroke();

  // Tick marks
  for (let i = 0; i <= 5; i++) {
    const a = startAngle + (totalAngle * i) / 5;
    const inner = r - lineW;
    const outer = r + lineW * 0.4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`;
    ctx.lineWidth = 1.5;
    ctx.lineCap = "butt";
    ctx.stroke();
  }

  // Value arc
  const value = 0.68 + Math.sin(t * 0.012) * 0.06;
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, startAngle + totalAngle * value);
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`;
  ctx.lineWidth = lineW;
  ctx.lineCap = "round";
  ctx.stroke();

  // Needle dot
  const needleAngle = startAngle + totalAngle * value;
  ctx.beginPath();
  ctx.arc(
    cx + Math.cos(needleAngle) * r,
    cy + Math.sin(needleAngle) * r,
    lineW * 0.5,
    0,
    Math.PI * 2,
  );
  ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.35)`;
  ctx.fill();
  ctx.lineCap = "butt";
}

function drawHeatmap(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cols = 8;
  const rows = 5;
  const pad = w * 0.04;
  const gap = 2.5;
  const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
  const cellH = (h - pad * 2 - gap * (rows - 1)) / rows;

  // Intensity values (0-1)
  const data = [
    [0.2, 0.3, 0.5, 0.7, 0.6, 0.8, 0.9, 0.7],
    [0.1, 0.4, 0.6, 0.5, 0.7, 0.6, 0.8, 0.85],
    [0.3, 0.2, 0.4, 0.6, 0.8, 0.7, 0.6, 0.75],
    [0.15, 0.35, 0.3, 0.5, 0.4, 0.6, 0.7, 0.65],
    [0.1, 0.2, 0.25, 0.3, 0.5, 0.4, 0.5, 0.55],
  ];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = pad + col * (cellW + gap);
      const y = pad + row * (cellH + gap);
      const base = data[row]![col]!;
      const wave = Math.sin(t * 0.02 + row * 0.8 + col * 0.6) * 0.06;
      const intensity = Math.max(0.04, Math.min(0.4, base * 0.4 + wave));

      ctx.beginPath();
      ctx.roundRect(x, y, cellW, cellH, 2.5);
      ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${intensity})`;
      ctx.fill();
    }
  }
}

function drawGrouped(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Grouped bar chart - 4 groups of 3 bars each (comparing options)
  const groups = 4;
  const barsPerGroup = 3;
  const groupGap = w * 0.08;
  const barGap = 2;
  const groupW = (w - groupGap * (groups + 1)) / groups;
  const barW = (groupW - barGap * (barsPerGroup - 1)) / barsPerGroup;

  const data = [
    [0.5, 0.7, 0.6],
    [0.65, 0.55, 0.8],
    [0.45, 0.75, 0.7],
    [0.7, 0.6, 0.85],
  ];

  const opacities = [0.3, 0.2, 0.12];

  for (let g = 0; g < groups; g++) {
    const groupX = groupGap + g * (groupW + groupGap);
    for (let b = 0; b < barsPerGroup; b++) {
      const x = groupX + b * (barW + barGap);
      const wave = Math.sin(t * 0.02 + g * 1.2 + b * 0.5) * h * 0.025;
      const barH = data[g]![b]! * h * 0.7 + wave;
      const y = h - barH;

      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [2, 2, 0, 0]);
      ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${opacities[b]})`;
      ctx.fill();
    }
  }
}

function drawRipple(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2;
  const cy = h / 2;
  const maxR = Math.min(w, h) * 0.45;
  const ringCount = 5;

  for (let i = 0; i < ringCount; i++) {
    // Each ring expands outward over time, looping
    const phase = (t * 0.002 + i / ringCount) % 1;
    const r = phase * maxR;
    const opacity = (1 - phase) * 0.25;

    if (opacity < 0.02) continue;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${opacity})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Subtle fill
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${opacity * 0.15})`;
    ctx.fill();
  }

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`;
  ctx.fill();
}

const drawFns: Record<ChartVariant, typeof drawGrowth> = {
  growth: drawGrowth,
  pie: drawPie,
  bars: drawBars,
  area: drawArea,
  scatter: drawScatter,
  steps: drawSteps,
  ring: drawRing,
  candlestick: drawCandlestick,
  radar: drawRadar,
  treemap: drawTreemap,
  streamgraph: drawStreamgraph,
  bubble: drawBubble,
  gauge: drawGauge,
  heatmap: drawHeatmap,
  grouped: drawGrouped,
  ripple: drawRipple,
};

export function MiniChart({ variant, className = "" }: MiniChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let t = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();

    const draw = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);
      drawFns[variant](ctx, w, h, t);
      t += 0.5;
      animationId = requestAnimationFrame(draw);
    };

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      t = 200;
      draw();
      cancelAnimationFrame(animationId!);
    } else {
      draw();
    }

    const onResize = () => {
      resize();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
