import { useEffect, useRef } from 'react'

/**
 * Fixed full-screen backdrop: slow-breathing glow orbs, cloudy membrane
 * outlines (SVG turbulence), and drifting luminous particles on a canvas.
 */
export default function WombBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let particles = []

    const palette = ['255,190,215', '230,150,255', '255,140,160', '200,170,255']

    const make = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(Math.random() * 0.18 + 0.03),
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.006 + 0.002,
      color: palette[(Math.random() * palette.length) | 0],
    })

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(110, (w * h) / 14000))
      particles = Array.from({ length: count }, make)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.phase += p.speed
        p.x += p.vx + Math.sin(p.phase) * 0.15
        p.y += p.vy
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        const a = 0.25 + (Math.sin(p.phase * 1.7) + 1) * 0.3
        const glow = p.r * 6
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow)
        g.addColorStop(0, `rgba(${p.color},${a})`)
        g.addColorStop(0.3, `rgba(${p.color},${a * 0.35})`)
        g.addColorStop(1, `rgba(${p.color},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, glow, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="womb" aria-hidden="true">
      <div className="womb__base" />
      <div className="womb__glow womb__glow--a" />
      <div className="womb__glow womb__glow--b" />
      <div className="womb__glow womb__glow--c" />
      <svg className="womb__clouds" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="cloudy" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="7">
              <animate attributeName="baseFrequency" dur="60s" values="0.012;0.017;0.012" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale="55" />
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <g filter="url(#cloudy)" fill="none" strokeLinecap="round">
          <ellipse cx="500" cy="500" rx="470" ry="440" stroke="rgba(255,170,205,0.16)" strokeWidth="3" />
          <ellipse cx="500" cy="510" rx="390" ry="360" stroke="rgba(210,150,255,0.13)" strokeWidth="2.5" />
          <ellipse cx="490" cy="500" rx="300" ry="285" stroke="rgba(255,140,170,0.12)" strokeWidth="2" />
          <ellipse cx="510" cy="490" rx="210" ry="200" stroke="rgba(230,180,255,0.10)" strokeWidth="2" />
          <path d="M80 300 C 260 180, 420 380, 620 250 S 900 160, 980 320" stroke="rgba(255,180,210,0.09)" strokeWidth="2" />
          <path d="M40 760 C 220 640, 380 860, 600 740 S 880 640, 990 760" stroke="rgba(200,150,255,0.09)" strokeWidth="2" />
        </g>
      </svg>
      <canvas ref={canvasRef} className="womb__particles" />
      <div className="womb__vignette" />
    </div>
  )
}
