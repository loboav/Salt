import { useState, useEffect } from 'react'

const PHONE = '+38 099 33 44 466'
const PHONE_LINK = 'tel:+380993344466'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#services', label: 'Послуги' },
    { href: '#process', label: 'Як працюємо' },
    { href: '#guarantee', label: 'Гарантії' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Контакти' },
  ]

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="navbar-logo">
          <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="18" fill="url(#logo-grad)" />
            <path d="M18 8C18 8 11 16 11 21c0 3.87 3.13 7 7 7s7-3.13 7-7c0-5-7-13-7-13z" fill="white" fillOpacity="0.9" />
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="36" y2="36">
                <stop stopColor="#0ea5e9" />
                <stop offset="1" stopColor="#0369a1" />
              </linearGradient>
            </defs>
          </svg>
          Burovik.top
        </a>

        <div className={`navbar-nav${menuOpen ? ' open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>

        <a href={PHONE_LINK} className="navbar-phone">
          📞 {PHONE}
        </a>

        <button
          className="navbar-burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
