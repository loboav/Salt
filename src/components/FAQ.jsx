import { useState } from 'react'

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const faqs = [
    {
      q: 'Як дізнатися, на якій глибині вода у Львові?',
      a: 'У нас є карти глибин Львівської області та великий досвід буріння. Точну глибину ми зможемо сказати після аналізу вашого розташування та безкоштовного виїзду спеціаліста.',
    },
    {
      q: 'Яку трубу краще використовувати для свердловини?',
      a: 'Ми рекомендуємо використовувати сертифіковані труби НПВХ діаметром від 50 до 125 мм. Вони не схильні до корозії та екологічно безпечні.',
    },
    {
      q: 'Чи потрібно готувати ділянку до буріння свердловини?',
      a: 'Бажано забезпечити під\'їзд для техніки (ширина від 2.5 м). Якщо під\'їзду немає, можливе буріння малогабаритною установкою без порушення ландшафту.',
    },
    {
      q: 'Яку гарантію ви надаєте на свердловину?',
      a: 'Ми надаємо офіційну гарантію на свердловину 5 років, використовуємо тільки сертифіковані матеріали та видаємо паспорт свердловини.',
    },
  ]

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq" id="faq" aria-label="Часті запитання про буріння свердловин у Львові">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Відповіді на <span className="highlight">популярні запитання</span>
          </h2>
          <p className="section-subtitle">
            Найпоширеніші питання наших клієнтів про буріння свердловин на воду у Львові та Львівській області.
          </p>
        </div>

        <div className="faq-list animate-on-scroll">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggle(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                {faq.q}
                <span className="arrow" aria-hidden="true">▼</span>
              </button>
              <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-q-${index}`}>
                <div className="faq-answer-inner">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
