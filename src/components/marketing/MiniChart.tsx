import { useEffect, useRef } from "react"

type ChartVariant =
  | "growth"
  | "pie"
  | "bars"
  | "area"
  | "scatter"
  | "steps"
  | "ring"

type MiniChartProps = {
  variant: ChartVariant
  className?: string
}

const BRAND = { r: 153, g: 104, b: 77 }

function drawGrowth(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Upward trending line with gentle wave
  ctx.beginPath()
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.4)`
  ctx.lineWidth = 2
  for (let x = 0; x <= w; x += 2) {
    const p = x / w
    const base = h * 0.82 - p * h * 0.55
    const wave = Math.sin(p * 5 + t * 0.02) * h * 0.03
    const y = base + wave
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
  }
  ctx.stroke()

  // Fill below
  ctx.lineTo(w, h)
  ctx.lineTo(0, h)
  ctx.closePath()
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.12)`)
  grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0)`)
  ctx.fillStyle = grad
  ctx.fill()

  // Second line
  ctx.beginPath()
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.2)`
  ctx.lineWidth = 1.5
  for (let x = 0; x <= w; x += 2) {
    const p = x / w
    const base = h * 0.88 - p * h * 0.35
    const wave = Math.sin(p * 4 + t * 0.015 + 1.5) * h * 0.025
    const y = base + wave
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
  }
  ctx.stroke()
}

function drawPie(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2
  const cy = h / 2
  const r = Math.min(w, h) * 0.36
  const slices = [0.35, 0.25, 0.22, 0.18]
  let angle = -Math.PI / 2 + t * 0.003

  for (let i = 0; i < slices.length; i++) {
    const sliceAngle = slices[i]! * Math.PI * 2
    const opacity = 0.15 + i * 0.08
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, r, angle, angle + sliceAngle)
    ctx.closePath()
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${opacity})`
    ctx.fill()
    ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.06)`
    ctx.lineWidth = 2
    ctx.stroke()
    angle += sliceAngle
  }

  // Inner cutout
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.5, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(255, 255, 255, 0.9)`
  ctx.fill()
}

function drawBars(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const barCount = 7
  const gap = w * 0.08
  const barW = (w - gap * (barCount + 1)) / barCount
  const heights = [0.4, 0.55, 0.48, 0.72, 0.6, 0.82, 0.68]

  for (let i = 0; i < barCount; i++) {
    const x = gap + i * (barW + gap)
    const targetH = heights[i]! * h * 0.75
    const wave = Math.sin(t * 0.015 + i * 0.8) * h * 0.02
    const barH = targetH + wave
    const y = h - barH

    const grad = ctx.createLinearGradient(x, y, x, h)
    grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`)
    grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`)
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.roundRect(x, y, barW, barH, [3, 3, 0, 0])
    ctx.fill()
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
    { base: 0.7, amp: 0.2, speed: 0.018, opacity: 0.2 },
    { base: 0.82, amp: 0.12, speed: 0.012, opacity: 0.12 },
  ]

  for (const layer of layers) {
    ctx.beginPath()
    for (let x = 0; x <= w; x += 2) {
      const p = x / w
      const y =
        h * layer.base -
        p * h * layer.amp +
        Math.sin(p * 6 + t * layer.speed) * h * 0.03
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.closePath()
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, ${layer.opacity})`
    ctx.fill()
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
  ] as const

  // Trend line
  ctx.beginPath()
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.15)`
  ctx.lineWidth = 1.5
  ctx.setLineDash([4, 4])
  ctx.moveTo(w * 0.05, h * 0.78)
  ctx.lineTo(w * 0.95, h * 0.25)
  ctx.stroke()
  ctx.setLineDash([])

  // Points
  for (const [px, py] of points) {
    const wave = Math.sin(t * 0.02 + px * 10) * 2
    ctx.beginPath()
    ctx.arc(w * px, h * py + wave, 3.5, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`
    ctx.fill()
  }
}

function drawSteps(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Step chart - like a waterfall
  const steps = [0.85, 0.72, 0.65, 0.58, 0.48, 0.42, 0.35, 0.28]
  const stepW = w / steps.length

  ctx.beginPath()
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.35)`
  ctx.lineWidth = 2

  for (let i = 0; i < steps.length; i++) {
    const x = i * stepW
    const wave = Math.sin(t * 0.015 + i) * h * 0.01
    const y = h * steps[i]! + wave
    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
    ctx.lineTo(x + stepW, y)
  }
  ctx.stroke()

  // Fill below
  ctx.lineTo(w, h)
  ctx.lineTo(0, h)
  ctx.closePath()
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`)
  grad.addColorStop(1, `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0)`)
  ctx.fillStyle = grad
  ctx.fill()
}

function drawRing(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cx = w / 2
  const cy = h / 2
  const r = Math.min(w, h) * 0.35
  const lineW = r * 0.2

  // Background ring
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.08)`
  ctx.lineWidth = lineW
  ctx.stroke()

  // Progress arc
  const progress = 0.72 + Math.sin(t * 0.01) * 0.03
  ctx.beginPath()
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress)
  ctx.strokeStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.25)`
  ctx.lineWidth = lineW
  ctx.lineCap = "round"
  ctx.stroke()
  ctx.lineCap = "butt"

  // Center text
  ctx.fillStyle = `rgba(${BRAND.r}, ${BRAND.g}, ${BRAND.b}, 0.3)`
  ctx.font = `600 ${r * 0.38}px system-ui`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(`${Math.round(progress * 100)}%`, cx, cy)
}

const drawFns: Record<ChartVariant, typeof drawGrowth> = {
  growth: drawGrowth,
  pie: drawPie,
  bars: drawBars,
  area: drawArea,
  scatter: drawScatter,
  steps: drawSteps,
  ring: drawRing,
}

export function MiniChart({ variant, className = "" }: MiniChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let t = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }

    resize()

    const draw = () => {
      const w = canvas.getBoundingClientRect().width
      const h = canvas.getBoundingClientRect().height
      ctx.clearRect(0, 0, w, h)
      drawFns[variant](ctx, w, h, t)
      t += 0.5
      animationId = requestAnimationFrame(draw)
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      t = 200
      draw()
      cancelAnimationFrame(animationId!)
    } else {
      draw()
    }

    const onResize = () => {
      resize()
    }
    window.addEventListener("resize", onResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", onResize)
    }
  }, [variant])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
