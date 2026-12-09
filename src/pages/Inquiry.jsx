import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'
import { sendForm } from '../lib/sendForm.js'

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

const HEARD_FROM = ['Social Media', 'Friend', 'Former Client', 'Local Birthing Course']

const INTERESTS = ['Birth support', 'Birth song sessions', 'Postpartum care', 'Placenta honoring']

export default function Inquiry() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ ...EMPTY, package: params.get('package') || '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [thanked, setThanked] = useState(false)
  const [sendError, setSendError] = useState('')
  const [botcheck, setBotcheck] = useState('')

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

  const submit = async (ev) => {
    ev.preventDefault()
    if (sending) return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setSending(true)
    setSendError('')
    try {
      await sendForm({
        subject: `Birth inquiry: ${form.name} (due ${form.dueDate})`,
        fromName: form.name,
        email: form.email,
        fields: {
          phone: form.phone || '—',
          'due date': form.dueDate,
          'planned birthplace': form.birthPlace,
          'first birth': form.firstBirth || '—',
          package: form.package || 'Not sure yet',
          interests: form.interests.join(', ') || '—',
          'heard from': form.heardFrom || '—',
          message: form.message || '—',
        },
        botcheck,
      })
      setThanked(true)
      // Let the button say thank you for a moment before showing the confirmation page.
      setTimeout(() => {
        setSent(true)
        window.scrollTo(0, 0)
      }, 1800)
    } catch {
      setSendError('Something went wrong sending your inquiry. Please try again, or email us directly.')
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <>
        <PageHero eyebrow="Thank you" title={`We hear you, ${form.name.split(' ')[0]}.`}>
          Your note has landed softly. Expect a reply within two days, usually with a few times we could meet for tea.
          <br /><br />
          I look forward to speaking with you, and thank you so much for taking some time with me here on my website.
          <br /><br />
          <em className="signoff">Take Good Care</em>
        </PageHero>
        <section className="section cta cta--lowered">
          <Link to="/" className="btn btn--outline">Return home</Link>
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
            <legend>About You</legend>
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
            <legend>Your Birth</legend>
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
                  <option value="Concordia">Concordia</option>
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
            <legend>In Your Words</legend>
            <Field label="How did you hear about Concordia?">
              <select value={form.heardFrom} onChange={set('heardFrom')}>
                <option value="">Select one</option>
                {HEARD_FROM.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </Field>
            <Field label="What are some questions that you might have today and an area of focus that you would like to discuss with me?">
              <textarea rows="5" value={form.message} onChange={set('message')} placeholder="A calm, candlelit room… my partner close… postpartum care at home to help me adjust…" />
            </Field>
          </fieldset>

          <input
            type="checkbox"
            name="botcheck"
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            checked={!!botcheck}
            onChange={(e) => setBotcheck(e.target.checked ? 'on' : '')}
          />
          {sendError && <p className="field__error" role="alert">{sendError}</p>}
          <button type="submit" className={`btn btn--wide btn--outline${thanked ? ' btn--thanked' : ''}`} disabled={sending || thanked}>
            {thanked ? 'Thank you!' : sending ? 'Sending…' : 'Send Inquiry'}
          </button>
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
