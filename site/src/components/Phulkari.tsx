import { useCallback, useEffect, useRef } from 'react'

/**
 * Phulkari drawn the way it is sewn: short parallel darning stitches of silk on cotton cloth.
 * Stitches lie either across or along the cloth, and real silk shines differently in each
 * direction, so a light that follows the pointer (or the scroll) makes the pattern glint.
 *
 * Cheap by design: no images, every stitch is drawn once, and nothing runs while idle or off screen.
 */

export type Palette = { cloth: string; threads: [string, string, string, string] }
const GOLD = '#e8a33d'
const PALETTES: Palette[] = [
  { cloth: '#6b1722', threads: [GOLD, '#f6d79c', '#c2185b', '#d9662b'] },
  { cloth: '#7d1440', threads: [GOLD, '#fbe3b4', '#e8622c', '#f2c14e'] },
  { cloth: '#4a0f18', threads: ['#d9662b', GOLD, '#f6d79c', '#c2185b'] },
  { cloth: '#1f4a36', threads: [GOLD, '#f6d79c', '#c2185b', '#e8a33d'] },
  { cloth: '#2c2f63', threads: ['#f2c14e', '#f6d79c', '#d6246b', GOLD] },
  { cloth: '#8a3414', threads: ['#f2c14e', '#fbe3b4', '#a3123f', GOLD] },
]

type Stitch = { color: number; along: boolean } | null
const mod = (n: number, m: number) => ((n % m) + m) % m

/** Four counted-thread patterns. x and y are cells from the centre; null leaves bare cloth. */
const PATTERNS: ((x: number, y: number) => Stitch)[] = [
  // concentric diamonds
  (x, y) => {
    const tx = mod(x + 8, 16) - 8, ty = mod(y + 8, 16) - 8
    const d = Math.abs(tx) + Math.abs(ty)
    if (d === 4 || d === 8) return null
    return { color: d < 2 ? 2 : d < 4 ? 1 : d < 8 ? 0 : d < 12 ? 3 : 2, along: tx * ty >= 0 }
  },
  // chequered garden of small diamonds
  (x, y) => {
    const tx = mod(x + 5, 10) - 5, ty = mod(y + 5, 10) - 5
    const d = Math.abs(tx) + Math.abs(ty)
    if (d === 5) return null
    const tile = mod(Math.floor((x + 5) / 10) + Math.floor((y + 5) / 10), 2)
    return d < 5 ? { color: d < 2 ? 2 : tile ? 0 : 3, along: tile === 1 } : { color: 1, along: tile === 0 }
  },
  // zigzag waves
  (x, y) => {
    const w = mod(y + Math.abs(mod(x + 6, 12) - 6), 12)
    if (w === 0 || w === 6) return null
    return { color: w < 6 ? (w < 3 ? 1 : 0) : w < 9 ? 2 : 3, along: mod(x + 6, 12) < 6 }
  },
  // eight-petal flowers
  (x, y) => {
    const tx = mod(x + 7, 14) - 7, ty = mod(y + 7, 14) - 7
    const ax = Math.abs(tx), ay = Math.abs(ty), hi = Math.max(ax, ay), lo = Math.min(ax, ay)
    if (hi <= 1) return { color: 2, along: true }
    if (hi <= 6 && lo <= Math.min(hi - 1, 6 - hi + 1) && lo > 0) return { color: hi > 4 ? 3 : 0, along: ax > ay }
    if (ax + ay >= 11) return { color: 1, along: tx * ty > 0 }
    return null
  },
]

/** Small repeatable random, so a given pattern always sews the same way. */
function rng(seed: number) {
  let s = seed * 9301 + 49297
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

type Layers = { base: HTMLCanvasElement; shine: [HTMLCanvasElement, HTMLCanvasElement]; tmp: HTMLCanvasElement }
type Cell = { px: number; py: number; stitch: NonNullable<Stitch>; jitter: number }

export default function Phulkari({ pattern = 0, cell = 11, duration = 3200, needle = false, className }: {
  /** Change this number to sew a different pattern and colour. */
  pattern?: number
  cell?: number
  duration?: number
  needle?: boolean
  className?: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const light = useRef({ x: 0.7, y: 0.25 })
  const paintRef = useRef<() => void>(() => {})
  const sewnOnce = useRef(false)

  const run = useCallback(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return () => {}
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const palette = PALETTES[mod(pattern, PALETTES.length)]
    const design = PATTERNS[mod(pattern, PATTERNS.length)]
    const dpr = Math.min(devicePixelRatio || 1, 2)

    let layers: Layers, cells: Cell[] = [], W = 0, H = 0, done = 0, frame = 0, start = 0
    let needleAt: { x: number; y: number; a: number } | null = null

    const make = () => Object.assign(document.createElement('canvas'), { width: W, height: H })

    const layout = () => {
      W = Math.round(el.clientWidth * dpr)
      H = Math.round(el.clientHeight * dpr)
      if (!W || !H) return false
      el.width = W
      el.height = H
      layers = { base: make(), shine: [make(), make()], tmp: make() }
      const s = cell * dpr, b = layers.base.getContext('2d')!
      b.fillStyle = palette.cloth
      b.fillRect(0, 0, W, H)
      // faint weave of the cotton
      b.fillStyle = 'rgba(255,255,255,.035)'
      for (let x = 0; x < W; x += 3 * dpr) b.fillRect(x, 0, dpr, H)
      b.fillStyle = 'rgba(0,0,0,.07)'
      for (let y = 0; y < H; y += 3 * dpr) b.fillRect(0, y, W, dpr)

      const random = rng(pattern + 3), nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / s / 2) + 1
      const list: (Cell & { order: number })[] = []
      for (let y = -ny; y <= ny; y++) for (let x = -nx; x <= nx; x++) {
        const stitch = design(x, y)
        if (!stitch) continue
        // sew outwards from the centre, round and round
        const ring = Math.abs(x) + Math.abs(y)
        list.push({ px: W / 2 + x * s, py: H / 2 + y * s, stitch, jitter: random(), order: ring + (Math.atan2(y, x) + Math.PI) / 6.3 })
      }
      cells = list.sort((a, c) => a.order - c.order)
      done = 0
      return true
    }

    const sew = (c: Cell) => {
      const s = cell * dpr, strands = 4, gap = s / strands
      const b = layers.base.getContext('2d')!, g = layers.shine[c.stitch.along ? 1 : 0].getContext('2d')!
      const width = gap * 0.78, from = -s / 2 + gap * 0.25, to = s / 2 - gap * 0.25
      for (const [q, style, w, off] of [
        [b, `rgba(20,0,6,${cell < 10 ? 0.24 : 0.36})`, width, dpr * 0.8],
        [b, palette.threads[c.stitch.color], width, 0],
        [b, `rgba(255,255,255,${0.1 + c.jitter * 0.12})`, width * 0.3, -width * 0.2],
        [g, '#fff3d6', width * 0.8, 0],
      ] as const) {
        q.strokeStyle = style
        q.lineWidth = w
        q.lineCap = 'round'
        q.beginPath()
        for (let i = 0; i < strands; i++) {
          const o = -s / 2 + gap * (i + 0.5) + off, wob = (((i * 7 + c.jitter * 10) % 3) - 1) * gap * 0.12
          if (c.stitch.along) { q.moveTo(c.px + o, c.py + from + wob); q.lineTo(c.px + o, c.py + to + wob) }
          else { q.moveTo(c.px + from + wob, c.py + o); q.lineTo(c.px + to + wob, c.py + o) }
        }
        q.stroke()
      }
    }

    const paint = () => {
      if (!W) return
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.drawImage(layers.base, 0, 0)
      const t = layers.tmp.getContext('2d')!, r = Math.hypot(W, H) * 0.42
      layers.shine.forEach((shine, i) => {
        // silk laid the other way catches the light from the other side
        const lx = (i ? light.current.x : 1 - light.current.x) * W, ly = light.current.y * H
        t.globalCompositeOperation = 'source-over'
        t.clearRect(0, 0, W, H)
        const glow = t.createRadialGradient(lx, ly, 0, lx, ly, r)
        glow.addColorStop(0, 'rgba(255,255,255,1)')
        glow.addColorStop(0.45, 'rgba(255,255,255,.35)')
        glow.addColorStop(1, 'rgba(255,255,255,0)')
        t.fillStyle = glow
        t.fillRect(0, 0, W, H)
        t.globalCompositeOperation = 'destination-in'
        t.drawImage(shine, 0, 0)
        ctx.globalCompositeOperation = 'soft-light'
        ctx.globalAlpha = 0.95
        ctx.drawImage(layers.tmp, 0, 0)
      })
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      if (needleAt) drawNeedle()
    }

    const drawNeedle = () => {
      const { x, y, a } = needleAt!, L = 46 * dpr
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(a)
      ctx.lineCap = 'round'
      // thread trailing from the eye
      ctx.strokeStyle = palette.threads[0]
      ctx.lineWidth = 1.6 * dpr
      ctx.beginPath()
      ctx.moveTo(-L, 0)
      ctx.bezierCurveTo(-L * 1.5, -L * 0.5, -L * 1.9, L * 0.5, -L * 2.5, -L * 0.1)
      ctx.stroke()
      ctx.shadowColor = 'rgba(0,0,0,.45)'
      ctx.shadowBlur = 6 * dpr
      ctx.shadowOffsetY = 4 * dpr
      const steel = ctx.createLinearGradient(0, -2 * dpr, 0, 2 * dpr)
      steel.addColorStop(0, '#fff')
      steel.addColorStop(1, '#a9a3a0')
      ctx.fillStyle = steel
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.quadraticCurveTo(-L * 0.6, -2.4 * dpr, -L, -1.8 * dpr)
      ctx.arc(-L, 0, 1.8 * dpr, -Math.PI / 2, Math.PI / 2, true)
      ctx.quadraticCurveTo(-L * 0.6, 2.4 * dpr, 0, 0)
      ctx.fill()
      ctx.restore()
    }

    const finish = () => {
      while (done < cells.length) sew(cells[done++])
      needleAt = null
      paint()
    }

    const step = (now: number) => {
      start ||= now
      const t = Math.min((now - start) / duration, 1)
      // unhurried first stitches, then quick, then settling into the last ones
      const p = t < 0.35 ? 0.9 * t * t : 0.11025 + (1 - Math.pow(1 - (t - 0.35) / 0.65, 2)) * 0.88975
      const target = Math.max(Math.round(p * cells.length), 12)
      while (done < Math.min(target, cells.length)) sew(cells[done++])
      if (t >= 1) return finish()
      if (needle) {
        // the needle runs round the diamond being sewn, always on its newest edge
        const c = cells[Math.min(done, cells.length - 1)]
        const reach = Math.abs(c.px - W / 2) + Math.abs(c.py - H / 2)
        const at = (turn: number) => {
          const cos = Math.cos(turn), sin = Math.sin(turn), k = reach / (Math.abs(cos) + Math.abs(sin))
          return { x: Math.min(Math.max(W / 2 + cos * k, 0), W), y: Math.min(Math.max(H / 2 + sin * k, 0), H) }
        }
        const turn = t * 14, spot = at(turn), next = at(turn + 0.25)
        needleAt = { ...spot, a: Math.atan2(next.y - spot.y, next.x - spot.x) }
      }
      // the light crosses the cloth while it is being sewn
      light.current = { x: 0.15 + t * 0.6, y: 0.2 + t * 0.15 }
      paint()
      frame = requestAnimationFrame(step)
    }

    if (!layout()) return () => {}
    paintRef.current = paint
    paint()

    const begin = () => {
      sewnOnce.current = true
      if (calm) finish()
      else frame = requestAnimationFrame(step)
    }
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      seen.disconnect()
      begin()
    }, { threshold: 0.25 })
    seen.observe(el)

    let lastW = el.clientWidth, lastH = el.clientHeight
    const resized = new ResizeObserver(() => {
      if (el.clientWidth === lastW && el.clientHeight === lastH) return
      lastW = el.clientWidth
      lastH = el.clientHeight
      cancelAnimationFrame(frame)
      if (layout() && sewnOnce.current) finish()
      else if (W) paint()
    })
    resized.observe(el)

    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      resized.disconnect()
    }
  }, [pattern, cell, duration, needle])

  useEffect(run, [run])

  // The light follows the pointer; on a phone it follows the scroll.
  useEffect(() => {
    const el = canvas.current
    const area = el?.parentElement
    if (!el || !area || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let queued = 0
    const shine = (x: number, y: number) => {
      light.current = { x: Math.min(Math.max(x, 0), 1), y: Math.min(Math.max(y, 0), 1) }
      queued ||= requestAnimationFrame(() => { queued = 0; paintRef.current() })
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      shine((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    }
    const scroll = () => {
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight) return
      const p = (innerHeight - r.top) / (innerHeight + r.height)
      shine(0.1 + p * 0.8, 0.35)
    }
    const touch = matchMedia('(hover: none)').matches
    if (touch) addEventListener('scroll', scroll, { passive: true })
    else area.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(queued)
      removeEventListener('scroll', scroll)
      area.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className={className} />
}
