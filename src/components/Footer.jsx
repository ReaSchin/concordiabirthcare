import { Link } from 'react-router-dom'
import { Logo, NAV } from './Header.jsx'
import SoundWave from './SoundWave.jsx'


export default function Footer() {
  return (
    <footer className="footer">
      <SoundWave className="soundwave--footer" id="wave-grad-footer" />
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>Homebirth doula care rooted in breath, rhythm, and the oldest lullabies we know. Held in song, born at home.</p>
        </div>
        <div>
          <h4>Wander</h4>
          <ul>
            {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            <li><Link to="/inquire">Inquiry Form</Link></li>
          </ul>
        </div>
        <div>
          <h4>Reach</h4>
          <ul>
            <li><a href="mailto:hello@harmonydoula.example">hello@harmonydoula.example</a></li>
            <li><a href="tel:+15555550123">(555) 555-0123</a></li>
            <li>El Dorado County &amp; the Sierra Foothills</li>
          </ul>
        </div>
        <div>
          <h4>Hours</h4>
          <ul>
            <li>Consultations · Mon–Thu</li>
            <li>On call · 24/7 from 37 weeks</li>
          </ul>
        </div>
      </div>
      <p className="footer__legal">
        © {new Date().getFullYear()} Harmony Doula · Made with love by the fireside. Doula care is not a substitute for medical care.
      </p>
    </footer>
  )
}
