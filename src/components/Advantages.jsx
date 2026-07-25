export default function Advantages() {
  const items = [
    {
      icon: '💎',
      color: 'blue',
      title: 'Сертифіковані матеріали',
      text: 'Використовуємо виключно сертифіковані матеріали високої якості для довговічності свердловини.',
    },
    {
      icon: '🛠️',
      color: 'green',
      title: 'Європейське обладнання',
      text: 'Висококваліфіковані спеціалісти працюють із професійним європейським обладнанням.',
    },
    {
      icon: '🚨',
      color: 'amber',
      title: 'Аварійна бригада',
      text: 'Швидке реагування на будь-які ситуації. Наявність власної оперативної аварійної бригади.',
    },
    {
      icon: '🤝',
      color: 'purple',
      title: 'Сервісний супровід',
      text: 'Повний сервісний супровід свердловини після здачі в експлуатацію. Ми завжди на зв\'язку.',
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
