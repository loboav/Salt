const PHONE_LINK = 'tel:+380993344466'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            Професійне буріння{' '}
            <span className="gradient-text">свердловин на воду</span>
          </h1>

          <p className="hero-description">
            Якщо вам потрібна свердловина з найкращою якістю та ціною, ви тут! Буримо машинами та малогабаритними установками без порушення ландшафту, навіть у важкодоступних місцях.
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
              <div className="hero-stat-number">10</div>
              <div className="hero-stat-label">Років досвіду</div>
            </div>
            <div>
              <div className="hero-stat-number">3-5</div>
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
                    <h4>Безкоштовний виїзд</h4>
                    <p>Кваліфікована консультація та перегляд ділянки безкоштовно!</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon green">🏔️</div>
                  <div>
                    <h4>Артезіанські свердловини</h4>
                    <p>Багаторічний досвід буріння артезіанських свердловин</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon amber">🔧</div>
                  <div>
                    <h4>Малогабаритні установки</h4>
                    <p>Буріння у важкодоступних місцях без заїзду великих машин</p>
                  </div>
                </div>
                <div className="hero-feature-item">
                  <div className="hero-feature-icon red">📋</div>
                  <div>
                    <h4>Гарантія 3-5 років</h4>
                    <p>Максимальний цикл робіт в найкоротші терміни за цікаву ціну</p>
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
