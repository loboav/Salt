export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Повний комплекс <span className="highlight">послуг</span>
          </h2>
          <p className="section-subtitle">
            Ми пропонуємо широкий спектр послуг з водопостачання "під ключ".
          </p>
        </div>

        <div className="services-list-grid animate-on-scroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '64px' }}>
          {['Буріння свердловин', 'Облаштування скважин', 'Встановлення насосного обладнання', 'Встановлення систем фільтрації', 'Чистка води', 'Теплові насоси'].map((service, index) => (
            <div key={index} style={{ padding: '20px 24px', background: 'var(--white)', border: '1px solid var(--dark-100)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '600', color: 'var(--dark-800)', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ color: 'var(--primary-500)', fontSize: '1.2rem' }}>✓</span> {service}
            </div>
          ))}
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Орієнтовна <span className="highlight">вартість</span>
          </h2>
        </div>

        <div className="pricing-table-wrapper animate-on-scroll">
          <table className="pricing-table">
            <thead>
              <tr>
                <th>ПАРАМЕТРИ</th>
                <th>АБІССІНСЬКА СВЕРДЛОВИНА</th>
                <th className="recommended">СВЕРДЛОВИНА НА ПІСОК 50мм (РЕКОМЕНДУЄМО)</th>
                <th>СВЕРДЛОВИНА НА ПІСОК 125мм</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ціль використання</td>
                <td>Тимчасово для дачі</td>
                <td className="highlight-cell">Дача, дім, полив</td>
                <td>Для великих об'єктів</td>
              </tr>
              <tr>
                <td>Діаметр труби</td>
                <td>32 мм (ПЕ)</td>
                <td className="highlight-cell">50 мм (НПВХ)</td>
                <td>125 мм (НПВХ)</td>
              </tr>
              <tr>
                <td>Дебіт (м³/год)</td>
                <td>0.3 – 1</td>
                <td className="highlight-cell">1.5 – 3</td>
                <td>3 – 5</td>
              </tr>
              <tr>
                <td>Тип насоса</td>
                <td>Поверхневий</td>
                <td className="highlight-cell">Поверхневий / Заглибний</td>
                <td>Заглибний 3" – 4"</td>
              </tr>
              <tr>
                <td>Термін служби</td>
                <td>до 10 років</td>
                <td className="highlight-cell">до 50 років</td>
                <td>до 50 років</td>
              </tr>
              <tr>
                <td>Вартість метра буріння</td>
                <td className="price-cell">від 400 грн/м</td>
                <td className="price-cell highlight-cell">від 600 грн/м</td>
                <td className="price-cell">від 1000 грн/м</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
