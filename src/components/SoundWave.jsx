// A soft, full-width sound wave. Each layer is a sine path two tiles wide that
// slides left by one tile, so the motion loops seamlessly.
const TILE = 1200
const HEIGHT = 120
const MID = HEIGHT / 2

const LAYERS = [
  { cycles: 3, amp: 22, dur: 18, width: 2, opacity: 0.75, breathe: 7 },
  { cycles: 4, amp: 14, dur: 26, width: 1.5, opacity: 0.5, breathe: 9 },
  { cycles: 2, amp: 30, dur: 34, width: 1.2, opacity: 0.35, breathe: 11 },
  { cycles: 6, amp: 8, dur: 22, width: 1, opacity: 0.4, breathe: 6 },
]

function wavePath(cycles, amp) {
  const k = (Math.PI * 2 * cycles) / TILE
  let d = `M 0 ${MID}`
  for (let x = 8; x <= TILE * 2; x += 8) {
    d += ` L ${x} ${(MID + Math.sin(x * k) * amp).toFixed(2)}`
  }
  return d
}

export default function SoundWave({ className = '', id = 'wave-grad' }) {
  return (
    <div className={`soundwave ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${TILE} ${HEIGHT}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f4a6c8" />
            <stop offset=".5" stopColor="#c9a4ff" />
            <stop offset="1" stopColor="#f4a6c8" />
          </linearGradient>
        </defs>
        {LAYERS.map((l, i) => (
          <g key={i} className="soundwave__breathe" style={{ animationDuration: `${l.breathe}s`, animationDelay: `${-i * 2}s` }}>
            <path
              className="soundwave__line"
              d={wavePath(l.cycles, l.amp)}
              stroke={`url(#${id})`}
              strokeWidth={l.width}
              strokeOpacity={l.opacity}
              fill="none"
              vectorEffect="non-scaling-stroke"
              style={{ animationDuration: `${l.dur}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
