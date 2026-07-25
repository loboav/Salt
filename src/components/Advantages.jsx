export default function Advantages() {
  const items = [
    {
      icon: '🛡️',
      color: 'blue',
      title: 'Гарантія 5 років',
      text: 'Ми впевнені в якості своєї роботи, тому надаємо офіційну гарантію 5 років.',
    },
    {
      icon: '💎',
      color: 'green',
      title: 'Сертифіковані матеріали',
      text: 'Використовуємо тільки перевірені та сертифіковані труби і насосне обладнання.',
    },
    {
      icon: '🤝',
      color: 'amber',
      title: 'Без передоплати',
      text: 'Оплата здійснюється тільки після успішного завершення всіх етапів робіт.',
    },
    {
      icon: '✨',
      color: 'purple',
      title: 'Після нас чисто',
      text: 'Це наш головний принцип роботи. Акуратно виконуємо буріння, прибираючи за собою.',
    },
  ]

  return (
    <section className="advantages" id="advantages">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Надійне буріння — <span className="highlight">ваш спокій</span>
          </h2>
          <p className="section-subtitle">
            Ми знаємо, як зробити так, щоб вода була завжди. Працюємо відповідально
            та з повною гарантією.
          </p>
        </div>

        <div className="advantages-grid">
          {items.map((item, i) => (
            <div className="advantage-card animate-on-scroll" key={i}>
              <div className={`advantage-icon ${item.color}`}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
