export default function Services() {
  return (
    <section className="services" id="services" aria-label="Послуги та ціни на буріння свердловин у Львові">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Повний комплекс <span className="highlight">послуг</span>
          </h2>
          <p className="section-subtitle">
            Ми пропонуємо широкий спектр послуг з буріння свердловин та водопостачання "під ключ" у Львові та Львівській області.
          </p>
        </div>

        <div className="services-list-grid animate-on-scroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '64px' }}>
          {['Буріння свердловин', 'Облаштування скважин', 'Встановлення насосного обладнання', 'Встановлення систем фільтрації', 'Чистка води', 'Теплові насоси'].map((service, index) => (
            <article key={index} style={{ padding: '20px 24px', background: 'var(--white)', border: '1px solid var(--dark-100)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '600', color: 'var(--dark-800)', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ color: 'var(--primary-500)', fontSize: '1.2rem' }} role="img" aria-label="Послуга доступна">✓</span> {service}
            </article>
          ))}
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Орієнтовна <span className="highlight">вартість</span>
          </h2>
          <p className="section-subtitle">
            Прозорі ціни на буріння свердловин у Львові. Вартість залежить від типу свердловини та глибини буріння.
          </p>
        </div>

        <div className="pricing-table-wrapper animate-on-scroll">
          <table className="pricing-table" aria-label="Порівняння цін на різні типи свердловин">
            <caption className="sr-only">Таблиця порівняння типів свердловин: абіссінська, на пісок 50мм та 125мм з цінами від 400 грн/м</caption>
            <thead>
              <tr>
                <th scope="col">ПАРАМЕТРИ</th>
                <th scope="col">АБІССІНСЬКА СВЕРДЛОВИНА</th>
                <th scope="col" className="recommended">СВЕРДЛОВИНА НА ПІСОК 50мм (РЕКОМЕНДУЄМО)</th>
                <th scope="col">СВЕРДЛОВИНА НА ПІСОК 125мм</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Ціль використання</th>
                <td>Тимчасово для дачі</td>
                <td className="highlight-cell">Дача, дім, полив</td>
                <td>Для великих об'єктів</td>
              </tr>
              <tr>
                <th scope="row">Діаметр труби</th>
                <td>32 мм (ПЕ)</td>
                <td className="highlight-cell">50 мм (НПВХ)</td>
                <td>125 мм (НПВХ)</td>
              </tr>
              <tr>
                <th scope="row">Дебіт (м³/год)</th>
                <td>0.3 – 1</td>
                <td className="highlight-cell">1.5 – 3</td>
                <td>3 – 5</td>
              </tr>
              <tr>
                <th scope="row">Тип насоса</th>
                <td>Поверхневий</td>
                <td className="highlight-cell">Поверхневий / Заглибний</td>
                <td>Заглибний 3" – 4"</td>
              </tr>
              <tr>
                <th scope="row">Термін служби</th>
                <td>до 10 років</td>
                <td className="highlight-cell">до 50 років</td>
                <td>до 50 років</td>
              </tr>
              <tr>
                <th scope="row">Вартість метра буріння</th>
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
