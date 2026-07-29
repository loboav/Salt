import { useState } from 'react'

const PHONE_LINK = 'tel:+380986292260'

export default function Hero() {
  const [location, setLocation] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!location.trim() || !phone.trim()) return
    setSubmitted(true)
    // Here you could integrate with a backend or Telegram bot
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="hero" id="hero" aria-label="Головний екран — буріння свердловин у Львові">
      <div className="container">
        <div className="hero-content">
          <h1>
            Буріння свердловин{' '}
            <span className="gradient-text">у Львові та області</span>
          </h1>

          <p className="hero-description">
            Виконуємо буріння свердловин під ключ (до 120 м) за вигідними цінами та в короткі строки. Без передоплати!
          </p>

          <div className="hero-buttons">
            <a href={PHONE_LINK} className="btn btn-primary btn-lg" aria-label="Зателефонувати для замовлення буріння свердловини">
              📞 Зателефонувати
            </a>
            <a href="#services" className="btn btn-secondary btn-lg" style={{
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.25)',
              color: '#fff'
            }} aria-label="Дізнатись ціни на буріння свердловин">
              Дізнатись ціни
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-number">X X</div>
              <div className="hero-stat-label">Років досвіду</div>
            </div>
            <div>
              <div className="hero-stat-number">5</div>
              <div className="hero-stat-label">Років гарантії</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-form-card" role="complementary" aria-label="Форма замовлення буріння свердловини">
            <h3 className="hero-form-title">
              Дізнайтесь глибину свердловини та вартість буріння
            </h3>
            <p className="hero-form-subtitle">
              Вкажіть ваш населений пункт — ми підберемо оптимальний варіант та розрахуємо вартість
            </p>

            {submitted ? (
              <div className="hero-form-success">
                <span className="hero-form-success-icon">✓</span>
                <p>Дякуємо! Ми зв'яжемось з вами найближчим часом.</p>
              </div>
            ) : (
              <form className="hero-form" onSubmit={handleSubmit} autoComplete="off">
                <div className="hero-form-group">
                  <label htmlFor="hero-location">Населений пункт *</label>
                  <input
                    id="hero-location"
                    type="text"
                    placeholder="м. Львів"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>
                <div className="hero-form-group">
                  <label htmlFor="hero-phone">Номер телефону *</label>
                  <input
                    id="hero-phone"
                    type="tel"
                    placeholder="+380 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="hero-form-btn">
                  Дізнатись вартість
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
