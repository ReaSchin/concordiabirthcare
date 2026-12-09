import { Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'

const VALUES = [
  ['Taking Good Care', 'The heart of it all. Every visit, every wave of labor, every postpartum morning is centered on caring for you well.'],
  ['Your Voice', 'You know yourself and your baby. I’ll help you feel confident speaking up for what you need.'],
  ['Strength Within', 'You already carry a deeply anchored power. My role is to help you feel it and trust it.'],
  ['Never Alone', 'From the first visit through the postpartum weeks, you simply do not have to do this alone.'],
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="A voice beside you">
        A birth doula and lifelong singer in the Sierra Foothills, here to help you feel the
        strength you already carry.
      </PageHero>

      <section className="section about-intro">
        <div className="about-intro__head">
          <p className="eyebrow">Aundrea Schindler · Birth Doula</p>
          <h2>Hello, I’m Aundrea</h2>
        </div>
        <div className="portrait">
          <img className="portrait__inner" src={`${import.meta.env.BASE_URL}aundrea.png`} alt="Aundrea Schindler, birth doula" />
        </div>
        <div className="about-intro__body">
          <p>
            I’m a trained birth doula based in the Sierra Foothills of California. For the past 14
            years, I’ve happily explored the beautiful trails, rivers, and lakes of El Dorado
            County. Typically, you’ll find me cooking in the kitchen, writing or performing music
            (I’ve sung professionally since the age of 16), supporting local artists, or creating
            my own art in the studio.
          </p>
          <p>
            For as long as I can remember, I have led my life with care for others as my
            priority. When my calling arrived in the spring of 2026 to begin my journey as a birth
            doula, I couldn’t deny the chance to extend the compassion that comes so naturally to
            me. It all just made sense, and I’m so grateful for this opportunity; it has already
            brought me such passion and pride.
          </p>
          <p>
            I’m here to encourage the strength you naturally carry and to help you feel
            confident in your voice as you advocate for yourself and your baby. All the while,
            I’ll care for your needs prenatally, throughout labor, and especially postpartum.
          </p>
          <ul className="creds">
            <li>Trained birth doula · 2026</li>
            <li>Professional singer since age 16</li>
            <li>Prenatal, labor &amp; postpartum support</li>
            <li>Serving El Dorado County &amp; the Sierra Foothills</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <blockquote className="quote">
          “Taking good care” is at the heart of being a loving and supportive doula. My goal is to
          support <em>you</em> during the biggest time of your life, and to help you know the
          deeply anchored power within you. It’s okay to ask yourself questions as you navigate
          what is best for you and your baby.
          <cite>— Aundrea</cite>
        </blockquote>
      </section>

      <section className="section">
        <div className="section__head">
          <p className="eyebrow">What I hold</p>
          <h2>Values, sung in four parts</h2>
        </div>
        <div className="grid grid--4">
          {VALUES.map(([t, d], i) => (
            <div key={t} className="value">
              <span className="value__num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta">
        <h2>Let’s meet over tea</h2>
        <p>Thank you so deeply for considering me as your birth doula. I’d love to hear your story.</p>
        <Link to="/inquire" className="btn">Request a consultation</Link>
      </section>
    </>
  )
}
