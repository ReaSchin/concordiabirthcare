import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  dueDate: '',
  birthPlace: 'home',
  firstBirth: '',
  package: '',
  interests: [],
  heardFrom: '',
  message: '',
}

const INTERESTS = ['Birth support', 'Birth song sessions', 'Postpartum care', 'Blessingway', 'Placenta honoring', 'Sibling prep']

export default function Inquiry() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ ...EMPTY, package: params.get('package') || '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggle = (v) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(v) ? f.interests.filter((x) => x !== v) : [...f.interests, v],
    }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please share your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'A valid email helps us reply.'
    if (!form.dueDate) e.dueDate = 'An estimated due date helps us check availability.'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    // No backend yet — wire this to Formspree, Netlify Forms, or an API route.
    console.info('Inquiry submitted', form)
    setSent(true)
  }

  if (sent) {
    return (
      <>
        <PageHero eyebrow="Thank you" title={`We hear you, ${form.name.split(' ')[0]}.`}>
          Your note has landed softly. Expect a reply within two days, usually with a few times we could meet for tea.
        </PageHero>
        <section className="section cta">
          <Link to="/" className="btn btn--ghost">Return home</Link>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero eyebrow="Inquiry" title="Tell us about your journey">
        Share as much or as little as feels right. There are no wrong answers here, only the beginning of a conversation.
      </PageHero>

      <section className="section">
        <form className="form panel" onSubmit={submit} noValidate>
          <fieldset>
            <legend>About you</legend>
            <div className="form__row">
              <Field label="Full name" error={errors.name}>
                <input value={form.name} onChange={set('name')} autoComplete="name" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </Field>
            </div>
            <div className="form__row">
              <Field label="Phone (optional)">
                <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </Field>
              <Field label="Estimated due date" error={errors.dueDate}>
                <input type="date" value={form.dueDate} onChange={set('dueDate')} />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend>Your birth</legend>
            <div className="form__row">
              <Field label="Planned birthplace">
                <select value={form.birthPlace} onChange={set('birthPlace')}>
                  <option value="home">Home</option>
                  <option value="birth-center">Birth center</option>
                  <option value="hospital">Hospital</option>
                  <option value="unsure">Still deciding</option>
                </select>
              </Field>
              <Field label="Package of interest">
                <select value={form.package} onChange={set('package')}>
                  <option value="">Not sure yet</option>
                  <option value="Seed">Seed</option>
                  <option value="Harmony">Harmony</option>
                  <option value="Bloom">Bloom</option>
                </select>
              </Field>
            </div>
            <div className="field">
              <span className="field__label">Is this your first birth?</span>
              <div className="pills">
                {['Yes', 'No'].map((v) => (
                  <label key={v} className={`pill ${form.firstBirth === v ? 'pill--on' : ''}`}>
                    <input type="radio" name="firstBirth" value={v} checked={form.firstBirth === v} onChange={set('firstBirth')} />
                    {v}
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="field__label">I’m interested in…</span>
              <div className="pills">
                {INTERESTS.map((v) => (
                  <label key={v} className={`pill ${form.interests.includes(v) ? 'pill--on' : ''}`}>
                    <input type="checkbox" checked={form.interests.includes(v)} onChange={() => toggle(v)} />
                    {v}
                  </label>
                ))}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>In your words</legend>
            <Field label="How did you hear about Harmony?">
              <input value={form.heardFrom} onChange={set('heardFrom')} />
            </Field>
            <Field label="What are you hoping for?">
              <textarea rows="5" value={form.message} onChange={set('message')} placeholder="A calm, candlelit room… my partner close… help with my fear of tearing…" />
            </Field>
          </fieldset>

          <button type="submit" className="btn btn--wide">Send inquiry</button>
        </form>
      </section>
    </>
  )
}

function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'field--error' : ''}`}>
      <span className="field__label">{label}</span>
      {children}
      {error && <span className="field__error">{error}</span>}
    </label>
  )
}
