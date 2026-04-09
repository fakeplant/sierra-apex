import { useEffect, useRef } from "react";

export function GrowthBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    // Generate smooth growth curves
    const curves = [
      { baseY: 0.78, amplitude: 0.15, speed: 0.08, phase: 0, opacity: 0.12 },
      { baseY: 0.55, amplitude: 0.12, speed: 0.06, phase: 2, opacity: 0.09 },
      { baseY: 0.32, amplitude: 0.1, speed: 0.05, phase: 4, opacity: 0.07 },
    ];

    const brandRgb = "23, 23, 23";

    const draw = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      const cellSize = 48;
      const scrollOffset = time * 0.15;

      // Draw grid - shifts upward over time
      ctx.strokeStyle = `rgba(${brandRgb}, 0.1)`;
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x <= w; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Horizontal lines - scroll upward
      const yOffset = scrollOffset % cellSize;
      for (let y = -cellSize + yOffset; y <= h + cellSize; y += cellSize) {
        // Fade out toward bottom
        const fade = 1 - Math.max(0, Math.min(1, y / (h * 0.7)));
        ctx.strokeStyle = `rgba(${brandRgb}, ${0.1 * fade})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw growth lines
      for (const curve of curves) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${brandRgb}, ${curve.opacity})`;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= w; x += 2) {
          const progress = x / w;
          // Static upward tilt left-to-right with gentle oscillation
          const tilt = progress * curve.amplitude;
          const wave =
            Math.sin(progress * 6 + time * curve.speed + curve.phase) *
            0.015 *
            (1 - progress * 0.3);
          const y = h * (curve.baseY - tilt - wave);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Fill area below the line with very subtle gradient
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, `rgba(${brandRgb}, ${curve.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(${brandRgb}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      time += 0.5;
      animationId = requestAnimationFrame(draw);
    };

    // Respect reduced motion
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      time = 200;
      draw();
      cancelAnimationFrame(animationId!);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        maskImage: "linear-gradient(to bottom, black 30%, transparent 85%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 30%, transparent 85%)",
      }}
      aria-hidden="true"
    />
  );
}
