export default function Process() {
  const steps = [
    {
      number: '1',
      title: 'Огляд ділянки',
      text: 'Безкоштовно приїжджаємо, консультуємо та визначаємо точку буріння свердловини.',
    },
    {
      number: '2',
      title: 'Буріння',
      text: 'Швидке та якісне буріння свердловини глибиною до 120 метрів.',
    },
    {
      number: '3',
      title: 'Облаштування',
      text: 'Встановлюємо та підключаємо надійне насосне обладнання.',
    },
    {
      number: '4',
      title: 'Запуск',
      text: 'Запускаємо систему водопостачання і пояснюємо, як нею користуватись.',
    },
    {
      number: '5',
      title: 'Супровід',
      text: 'Консультуємо по сантехніці й обладнанню після завершення робіт.',
    },
  ]

  return (
    <section className="process" id="process" aria-label="Етапи буріння свердловини під ключ">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Як ми <span className="highlight">працюємо</span>
          </h2>
          <p className="section-subtitle">
            5 простих кроків від замовлення до чистої води у вашому домі. Після нас чисто — це наш принцип роботи.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, i) => (
            <article className="process-step animate-on-scroll" key={i}>
              <div className="process-number" aria-label={`Крок ${step.number}`}>{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
