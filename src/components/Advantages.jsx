export default function Advantages() {
  const items = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: 'Гарантія 5 років',
      text: 'Ми впевнені в якості своєї роботи, тому надаємо офіційну гарантію на всі виконані роботи.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      title: 'Сертифіковані матеріали',
      text: 'Використовуємо перевірені труби НПВХ і надійне насосне обладнання.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      ),
      title: 'Без передоплати',
      text: 'Оплата здійснюється тільки після успішного завершення буріння.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: 'Повний супровід',
      text: 'Надаємо повний супровід на всіх етапах: від першого дзвінка до запуску води.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      title: 'Роботи "під ключ"',
      text: 'Від буріння до підключення автоматики та заведення води в будинок.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
      title: 'Після нас чисто',
      text: 'Акуратно виконуємо буріння, намагаючись мінімально порушувати ландшафт.',
    },
  ]

  return (
    <section className="advantages" id="guarantee" aria-label="Чому обирають нас">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Чому обирають <span className="highlight">BurExpert</span>?
          </h2>
          <p className="section-subtitle">
            Ми знаємо, як зробити так, щоб вода була завжди. Працюємо відповідально та з повною гарантією.
          </p>
        </div>
        
        <div className="advantages-list">
          {items.map((item, i) => (
            <div className="advantage-item animate-on-scroll" key={i}>
              <div className="advantage-icon" aria-hidden="true">{item.icon}</div>
              <div className="advantage-content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 0L48 10.7C96 21.3 192 42.7 288 48C384 53.3 480 42.7 576 32C672 21.3 768 10.7 864 16C960 21.3 1056 42.7 1152 48C1248 53.3 1344 42.7 1392 37.3L1440 32V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V0Z" fill="var(--white)"/>
        </svg>
      </div>
    </section>
  )
}
