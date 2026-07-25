import { useState } from 'react'

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const faqs = [
    {
      q: 'Як дізнатися, на якій глибині вода?',
      a: 'У нас є карти глибин Київської області та великий досвід буріння. Точну глибину ми зможемо сказати після аналізу вашого розташування.',
    },
    {
      q: 'Яку трубу краще використовувати?',
      a: 'Ми рекомендуємо використовувати сертифіковані труби НПВХ діаметром від 50 до 125 мм. Вони не схильні до корозії та екологічно безпечні.',
    },
    {
      q: 'Чи потрібно готувати ділянку до буріння?',
      a: 'Бажано забезпечити під\'їзд для техніки (ширина від 2.5 м). Якщо під\'їзду немає, можливе буріння малогабаритною установкою.',
    },
    {
      q: 'Яку гарантію ви надаєте?',
      a: 'Ми надаємо гарантію на свердловину від 3 до 5 років, залежно від конструкції та матеріалів, а також паспорт свердловини.',
    },
  ]

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Відповіді на <span className="highlight">популярні запитання</span>
          </h2>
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
              >
                {faq.q}
                <span className="arrow">▼</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
