import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'
import { sendForm } from '../lib/sendForm.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const valid = form.name.trim() && /^\S+@\S+\.\S+$/.test(form.email) && form.message.trim()

  const submit = async (e) => {
    e.preventDefault()
    if (!valid || sending) return
    setSending(true)
    setError('')
    try {
      await sendForm({
        subject: `Contact form: ${form.name}`,
        fromName: form.name,
        email: form.email,
        fields: { message: form.message },
        botcheck,
      })
      setSent(true)
    } catch {
      setError('Something went wrong sending your message. Please try again, or email us directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Send a little note">
        A question about classes, a hello from a past family, a note for the press: it all lands here. For birth inquiries, please use the{' '}
        <Link to="/inquire">inquiry form</Link>.
      </PageHero>

      <section className="section split split--top split--contact">
        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:concordiabirthcare@gmail.com">concordiabirthcare@gmail.com</a>
          </div>
          <div className="contact-item">
            <h3>Based in</h3>
            <p>Sierra Foothills<br />El Dorado County, California</p>
          </div>
          <div className="contact-item">
            <h3>Response time</h3>
            <p>Within two days. Clients on call: anytime.</p>
          </div>
        </div>

        <form
          className="form panel"
          onSubmit={submit}
        >
          {sent ? (
            <div className="sent">
              <p className="eyebrow">Received</p>
              <h2>Thank you, {form.name.split(' ')[0]}.</h2>
              <p>Your message is tucked safely in our inbox. We’ll write back soon.</p>
            </div>
          ) : (
            <>
              <label className="field">
                <span className="field__label">Name</span>
                <input value={form.name} onChange={set('name')} required autoComplete="name" />
              </label>
              <label className="field">
                <span className="field__label">Email</span>
                <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
              </label>
              <label className="field">
                <span className="field__label">Message</span>
                <textarea rows="6" value={form.message} onChange={set('message')} required />
              </label>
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
              {error && <p className="field__error" role="alert">{error}</p>}
              <button className="btn btn--wide" disabled={!valid || sending}>
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </>
          )}
        </form>
      </section>
    </>
  )
}
