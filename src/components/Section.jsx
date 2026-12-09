export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <p className="lede">{children}</p>}
      <Notes />
    </section>
  )
}

const GLYPHS = ['♪', '♫', '♩', '♬']

// Fixed (not random) so the layout is identical on every render.
// lane: vertical position %, size: rem, dur: seconds to cross, delay: seconds offset, dir: 1 = left→right
const NOTE_SPECS = [
  { lane: 10, size: 2.2, dur: 34, delay: 0, dir: 1 },
  { lane: 62, size: 3.0, dur: 42, delay: -8, dir: -1 },
  { lane: 30, size: 1.7, dur: 28, delay: -15, dir: 1 },
  { lane: 80, size: 2.6, dur: 38, delay: -22, dir: 1 },
  { lane: 45, size: 3.4, dur: 50, delay: -5, dir: -1 },
  { lane: 18, size: 1.9, dur: 31, delay: -19, dir: -1 },
  { lane: 70, size: 2.1, dur: 36, delay: -27, dir: -1 },
  { lane: 38, size: 2.8, dur: 44, delay: -33, dir: 1 },
  { lane: 88, size: 1.6, dur: 26, delay: -11, dir: -1 },
  { lane: 5, size: 2.4, dur: 40, delay: -30, dir: -1 },
  { lane: 55, size: 1.8, dur: 30, delay: -3, dir: 1 },
  { lane: 25, size: 3.2, dur: 48, delay: -40, dir: -1 },
  { lane: 75, size: 2.0, dur: 33, delay: -14, dir: 1 },
  { lane: 50, size: 2.5, dur: 39, delay: -24, dir: 1 },
]

/** Musical notes that bob and twinkle while drifting edge to edge across the viewport. */
export function Notes() {
  return (
    <div className="notes" aria-hidden="true">
      {NOTE_SPECS.map((n, i) => (
        <span
          key={i}
          className={`note ${n.dir < 0 ? 'note--rtl' : ''}`}
          style={{
            top: `${n.lane}%`,
            fontSize: `${n.size}rem`,
            animationDuration: `${n.dur}s`,
            animationDelay: `${n.delay}s`,
          }}
        >
          <span className="note__bob" style={{ animationDelay: `${(i * -1.4) % 7}s` }}>
            {GLYPHS[i % GLYPHS.length]}
          </span>
        </span>
      ))}
    </div>
  )
}

export function Card({ title, icon, children }) {
  return (
    <article className="card">
      {icon && <div className="card__icon">{icon}</div>}
      <h3>{title}</h3>
      <div className="card__body">{children}</div>
    </article>
  )
}
