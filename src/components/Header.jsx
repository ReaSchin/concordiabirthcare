import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/stories', label: 'Birth Stories' },
  { to: '/contact', label: 'Contact' },
]

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Harmony home">
      <svg viewBox="0 0 48 48" className="logo__mark" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".55" />
        <circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".8" />
        <path d="M28 14a10 10 0 1 0 0 20a7.6 7.6 0 1 1 0-20z" fill="currentColor" />
      </svg>
      <span className="logo__text">
        Harmony
        <small>homebirth doula · song</small>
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
