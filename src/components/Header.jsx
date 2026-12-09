import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/stories', label: 'Birth Stories' },
  { to: '/contact', label: 'Contact' },
]

export function Logo({ stacked = false }) {
  return (
    <Link to="/" className="logo" aria-label="Concordia Birth Care home">
      <svg viewBox="0 0 64 64" className="logo__mark" aria-hidden="true">
        {/* crescent moon, opening to the upper left */}
        <path d="M24 12 A22 22 0 1 1 24 52 A20 20 0 0 0 24 12 Z" fill="currentColor" transform="rotate(30 32 32)" />
        {/* small twinkling stars in the hollow of the moon */}
        <g fill="currentColor">
          <path className="logo__star" d="M21 18.5 Q21 23 25.5 23 Q21 23 21 27.5 Q21 23 16.5 23 Q21 23 21 18.5 Z" />
          <path className="logo__star" d="M12 34.2 Q12 37 14.8 37 Q12 37 12 39.8 Q12 37 9.2 37 Q12 37 12 34.2 Z" />
          <path className="logo__star" d="M31 12.6 Q31 15 33.4 15 Q31 15 31 17.4 Q31 15 28.6 15 Q31 15 31 12.6 Z" />
        </g>
      </svg>
      <span className="logo__text">
        <span className="rose-gold">Concordia</span>
        <small className={stacked ? 'logo__tag--stacked' : undefined}>
          {stacked ? (<><span>birth care</span><span>doula services</span></>) : 'birth care · doula services'}
        </small>
      </span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <Logo />
        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span className={`burger ${open ? 'burger--open' : ''}`} />
        </button>
        <nav id="site-nav" className={`nav ${open ? 'nav--open' : ''}`}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav__link">
              {n.label}
            </NavLink>
          ))}
          <Link to="/inquire" className="btn btn--small">Inquire</Link>
        </nav>
      </div>
    </header>
  )
}
