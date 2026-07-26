const PHONE_LINK = 'tel:+380986292260'

export default function Hero() {
  return (
    <section className="hero" id="hero">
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
            <a href={PHONE_LINK} className="btn btn-primary btn-lg">
              📞 Зателефонувати
            </a>
            <a href="#services" className="btn btn-secondary btn-lg" style={{
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.25)',
              color: '#fff'
            }}>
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
          <div className="hero-visual-card">
            <div className="hero-visual-inner">
              <div className="hero-feature-list">
                <div className="hero-feature-item">
                  <div className="hero-feature-icon blue">💧</div>
                  <div>
                    <h4>Буріння до 120 метрів</h4>
                    <p>Професійне буріння для забезпечення чистою водою</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon green">🏔️</div>
                  <div>
                    <h4>Безкоштовний виїзд</h4>
                    <p>Приїжджаємо, визначаємо точку буріння та консультуємо</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon amber">🔧</div>
                  <div>
                    <h4>Свердловина під ключ</h4>
                    <p>Встановлюємо обладнання, запускаємо систему та пояснюємо як користуватись</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon red">📋</div>
                  <div>
                    <h4>Без передоплати</h4>
                    <p>Офіційна гарантія 5 років та сертифіковані матеріали</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
