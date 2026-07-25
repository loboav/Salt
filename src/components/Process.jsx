export default function Process() {
  const steps = [
    {
      number: '1',
      title: 'Заявка',
      text: 'Ви залишаєте заявку або телефонуєте нам для консультації.',
    },
    {
      number: '2',
      title: 'Огляд ділянки',
      text: 'Безкоштовний виїзд майстра для оцінки та вибору місця буріння.',
    },
    {
      number: '3',
      title: 'Буріння',
      text: 'Процес буріння свердловини займає від 1 до 2 днів.',
    },
    {
      number: '4',
      title: 'Чиста вода',
      text: 'Прокачування свердловини, облаштування та здача об\'єкта.',
    },
  ]

  return (
    <section className="process" id="process">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Як ми <span className="highlight">працюємо</span>
          </h2>
        </div>

        <div className="process-grid">
          {steps.map((step, i) => (
            <div className="process-step animate-on-scroll" key={i}>
              <div className="process-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
