import { Link } from 'react-router-dom'
import { Card, Notes } from '../components/Section.jsx'
import SoundWave from '../components/SoundWave.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Birth doula · Sierra Foothills · El Dorado County</p>
        <h1>
          What is <em className="rose-gold">Concordia</em>?
        </h1>
        <p className="lede">
          The Mission behind Concordia is to provide compassionate comfort measures, confidence in
          evidence-based education, and strength in the agency for you and your baby. All the
          while providing warm harmonies in song to further build a comfortable and peaceful
          birth environment.
        </p>
        <div className="hero__actions">
          <Link to="/inquire" className="btn">Begin your inquiry</Link>
          <Link to="/about" className="btn btn--ghost">Meet Aundrea</Link>
        </div>
        <SoundWave />
        <Notes />
      </section>

      <section className="section section--pull-up split philosophy">
        <div className="orb-frame" aria-hidden="true">
          <div className="orb-frame__ring" />
          <div className="orb-frame__ring orb-frame__ring--2" />
          <div className="orb-frame__core" />
        </div>
        <div>
          <p className="eyebrow">My philosophy</p>
          <h2>The strength is already yours</h2>
          <p>
            You carry a deeply anchored power within you. My role is to help you feel it, trust
            it, and lean on it. That means encouraging you to ask questions, of your care team
            and of yourself, as you navigate what is best for you and your baby.
          </p>
          <p>
            I’ll help you feel confident speaking up for yourself and your baby, and I’ll take
            care of the rest: the comfort, the calm, and the reassurance that you are doing
            beautifully.
          </p>
          <Link to="/about" className="link-arrow">Read Aundrea’s story →</Link>
        </div>
      </section>

      <section className="section">
        <blockquote className="quote">
          “Taking good care” is at the heart of being a loving and supportive doula. My goal is
          to support <em>you</em> during the biggest time of your life.
          <cite>— Aundrea Schindler, Birth Doula</cite>
        </blockquote>
      </section>

      <section className="section cta">
        <h2>You don’t have to go this alone</h2>
        <p>
          Tell me your due date and a little about your hopes. I’d be honored to be considered
          as your birth doula.
        </p>
        <Link to="/inquire" className="btn">Send an inquiry</Link>
      </section>

      <section className="section">
        <div className="section__head">
          <p className="eyebrow">Support in every season</p>
          <h2>Before, during, and after</h2>
        </div>
        <div className="grid grid--3">
          <Card title="Prenatally" icon="◌">
            We’ll meet to shape your birth plan together, explore prenatal nutrition to nourish
            you and your baby, and talk through the postpartum care you’ll want waiting for you.
          </Card>
          <Card title="Through Labor" icon={<span className="card__glyph--lg">♪</span>}>
            I’ll stay compassionate and focused on you from the first wave to the last,
            empowering you with full agency to make the choices that feel right for you and
            your baby.
          </Card>
          <Card title="Postpartum" icon={<span className="card__glyph--lg">☾</span>}>
            Especially here. For up to the first two weeks, I’ll cook, keep the house tidy, and
            care for your baby, including overnights and help with feedings, so you can rest
            and heal.
          </Card>
        </div>
      </section>
    </>
  )
}
