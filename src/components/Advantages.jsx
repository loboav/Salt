export default function Advantages() {
  const items = [
    {
      icon: '🛡️',
      iconAlt: 'Іконка гарантії',
      color: 'blue',
      title: 'Гарантія 5 років',
      text: 'Ми впевнені в якості своєї роботи, тому надаємо офіційну гарантію 5 років на всі виконані роботи.',
    },
    {
      icon: '💎',
      iconAlt: 'Іконка сертифікованих матеріалів',
      color: 'green',
      title: 'Сертифіковані матеріали',
      text: 'Використовуємо тільки перевірені та сертифіковані труби НПВХ і насосне обладнання.',
    },
    {
      icon: '🤝',
      iconAlt: 'Іконка без передоплати',
      color: 'amber',
      title: 'Без передоплати',
      text: 'Оплата здійснюється тільки після успішного завершення всіх етапів робіт з буріння свердловини.',
    },
    {
      icon: '✨',
      iconAlt: 'Іконка чистоти після робіт',
      color: 'purple',
      title: 'Після нас чисто',
      text: 'Це наш головний принцип роботи. Акуратно виконуємо буріння, прибираючи за собою.',
    },
  ]

  return (
    <section className="advantages" id="guarantee" aria-label="Гарантії та переваги компанії BurExpert">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Надійне буріння — <span className="highlight">ваш спокій</span>
          </h2>
          <p className="section-subtitle">
            Ми знаємо, як зробити так, щоб вода була завжди. Працюємо відповідально
            та з повною гарантією на буріння свердловин у Львові та Львівській області.
          </p>
        </div>

        <div className="advantages-grid">
          {items.map((item, i) => (
            <article className="advantage-card animate-on-scroll" key={i}>
              <div className={`advantage-icon ${item.color}`} role="img" aria-label={item.iconAlt}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
