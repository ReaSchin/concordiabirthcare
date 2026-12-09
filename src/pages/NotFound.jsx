import { Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This path drifted away">
        Even the best-laid birth plans take a detour now and then. Let’s find our way back.
      </PageHero>
      <section className="section cta">
        <Link to="/" className="btn">Return home</Link>
      </section>
    </>
  )
}
