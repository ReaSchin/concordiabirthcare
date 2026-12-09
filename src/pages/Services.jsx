import { Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'

const PACKAGES = [
  {
    name: 'Seed',
    price: '$950',
    note: 'Birth support essentials',
    items: ['Two prenatal visits', 'On call from 37 weeks', 'Continuous labor support', 'One postpartum visit'],
  },
  {
    name: 'Concordia',
    price: '$1,650',
    note: 'Our most chosen journey',
    featured: true,
    items: ['Four prenatal visits', 'Personal birth-song session', 'Continuous labor support', 'Three postpartum visits', 'Text support, day & night'],
  },
  {
    name: 'Bloom',
    price: '$2,400',
    note: 'Full-circle care',
    items: ['Everything in Concordia', 'Placenta honoring', 'Six postpartum visits', 'Lactation check-ins', 'Family song recording'],
  },
]

const ADDONS = [
  ['Birth Song Sessions', 'Two evenings of toning, breath, and lullaby practice for you and your partner, so the sounds feel familiar by the time labor begins.'],
  ['Postpartum Nourishment', 'A freezer stocked with bone broth, golden milk, and slow-cooked stews, plus an herbal sitz bath blend for those tender first days.'],
  ['Sibling Preparation', 'A gentle storytime visit with picture books, a baby doll, and a big-sibling song, so older children feel part of the welcome.'],
  ['Blessingway Circle', 'A gathering of your people in the last weeks of pregnancy: beads, candles, foot washing, and voices raised just for you.'],
]

const FAQ = [
  ['Do you attend hospital births too?', 'Yes. Most of our families birth at home, but we gladly support birth center and hospital births. Our role is the same wherever you are: comfort, advocacy, and steady presence.'],
  ['Do I need to sing?', 'Not at all. Some people hum, some moan, some stay silent and just listen. The sounds we teach are about loosening the body, not performance. Your voice is welcome exactly as it is.'],
  ['Are you a midwife?', 'No. A doula doesn’t perform clinical care. We work alongside your midwife or doctor, focusing on your emotional and physical comfort while they focus on safety.'],
  ['What area do you serve?', 'El Dorado County and the Sierra Foothills. If you’re a little farther, ask; we can often add a small travel fee.'],
  ['Do you offer a sliding scale?', 'Yes. Two spots each season are set aside for reduced fees, no explanation required. Just mention it in your inquiry.'],
]

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Care in every trimester">
        From the first flutter to the first family walk around the block, choose the circle of
        support that fits your family.
      </PageHero>

      <section className="section">
        <div className="grid grid--3 packages">
          {PACKAGES.map((p) => (
            <article key={p.name} className={`package ${p.featured ? 'package--featured' : ''}`}>
              {p.featured && <span className="package__badge">Most loved</span>}
              <h3>{p.name}</h3>
              <p className="package__note">{p.note}</p>
              <p className="package__price">{p.price}</p>
              <ul>
                {p.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <Link to={`/inquire?package=${p.name}`} className={`btn ${p.featured ? '' : 'btn--ghost'}`}>
                Inquire about {p.name}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <p className="eyebrow">Gentle additions</p>
          <h2>Weave in what you need</h2>
        </div>
        <div className="grid grid--2">
          {ADDONS.map(([t, d]) => (
            <div key={t} className="addon">
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section faq">
        <div className="section__head">
          <p className="eyebrow">Questions</p>
          <h2>Softly asked, softly answered</h2>
        </div>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  )
}
