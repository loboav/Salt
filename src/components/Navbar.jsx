import { useState, useEffect } from 'react'

const PHONE = '098 629 2260'
const PHONE_LINK = 'tel:+380986292260'
const TG_LINK = 'https://t.me/+380986292260'
const WA_LINK = 'https://wa.me/380986292260'
const VIBER_LINK = 'viber://chat?number=%2B380986292260'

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
    { href: '#gallery', label: 'Галерея' },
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
          BurExpert
        </a>

        <div className={`navbar-nav${menuOpen ? ' open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-contacts">
          <a href={TG_LINK} className="navbar-social tg" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#24A1DE"/>
              <path d="M7.4 15.6L21.8 9.8C22.4 9.5 23 9.9 22.8 10.5L20.3 22.1C20.1 22.8 19.3 23.1 18.7 22.7L14.7 19.6L12.7 21.5C12.4 21.8 12 21.6 12 21.2V18L20.2 10.7C20.4 10.5 20.1 10.2 19.9 10.4L9.6 16.9L7.3 16.1C6.7 15.9 6.8 15.8 7.4 15.6Z" fill="white"/>
            </svg>
          </a>
          <a href={VIBER_LINK} className="navbar-social viber" target="_blank" rel="noopener noreferrer" aria-label="Viber">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#7360F2"/>
              <path d="M22.5 19.4C22.2 20.3 20.9 21.5 19.9 21.8C19.3 22 18.4 22.1 15.3 20.8C12.1 19.4 9.6 16.3 8.3 13.5C7.5 11.7 7.7 10 8.5 8.9C9 8.2 9.7 7.8 10.4 7.8C10.7 7.8 11 7.8 11.2 7.8C11.7 7.8 12 8.1 12.2 8.6C12.7 9.8 13.4 11.5 13.5 11.8C13.7 12.2 13.7 12.6 13.4 13C13.3 13.2 13.1 13.4 12.9 13.7C12.7 13.9 12.5 14.2 12.8 14.7C13.6 16.1 15 17.5 16.4 18.3C16.9 18.6 17.2 18.4 17.4 18.2C17.7 18 17.9 17.8 18.1 17.6C18.5 17.3 18.9 17.3 19.3 17.5C19.6 17.6 21.3 18.3 22.5 18.8C22.9 19 22.7 19.2 22.5 19.4Z" fill="white"/>
            </svg>
          </a>
          <a href={WA_LINK} className="navbar-social wa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#25D366"/>
              <path d="M16 7.5C11.3 7.5 7.5 11.3 7.5 16C7.5 17.7 8 19.3 8.9 20.7L7.5 24.5L11.5 23.2C12.8 24 14.4 24.5 16 24.5C20.7 24.5 24.5 20.7 24.5 16C24.5 11.3 20.7 7.5 16 7.5ZM16 23.1C14.6 23.1 13.3 22.7 12.2 22L11.9 21.8L9.5 22.6L10.3 20.3L10.1 20C9.3 18.8 8.9 17.4 8.9 16C8.9 12.1 12.1 8.9 16 8.9C19.9 8.9 23.1 12.1 23.1 16C23.1 19.9 19.9 23.1 16 23.1ZM19.9 18.1C19.7 18 18.6 17.4 18.4 17.3C18.2 17.2 18 17.2 17.9 17.4C17.7 17.6 17.2 18.2 17.1 18.3C17 18.5 16.8 18.5 16.6 18.4C16.4 18.3 15.6 18 14.7 17.2C14 16.6 13.5 15.8 13.4 15.6C13.3 15.4 13.4 15.3 13.5 15.2C13.6 15.1 13.7 14.9 13.8 14.8C13.9 14.7 14 14.6 14 14.4C14.1 14.2 14 14.1 14 14C14 13.9 13.4 12.5 13.2 11.9C13 11.4 12.8 11.5 12.7 11.5C12.6 11.5 12.4 11.5 12.2 11.5C12 11.5 11.7 11.6 11.5 11.8C11.3 12 10.7 12.6 10.7 13.8C10.7 15 11.6 16.2 11.7 16.3C11.8 16.5 13.5 19.1 16.1 20.2C16.7 20.5 17.2 20.7 17.6 20.8C18.2 21 18.8 21 19.3 20.9C19.8 20.8 20.9 20.2 21.1 19.6C21.3 19 21.3 18.5 21.2 18.4C21.2 18.3 21 18.2 19.9 18.1Z" fill="white"/>
            </svg>
          </a>

          <a href={PHONE_LINK} className="navbar-phone">
            📞 {PHONE}
          </a>
        </div>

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
