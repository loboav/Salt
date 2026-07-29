export default function Reviews() {
  const reviews = [
    {
      name: 'Олександр',
      location: 'Пустомити',
      rating: 5,
      text: 'Хлопці молодці! Пробурили свердловину за один день. Вода чиста, напір відмінний. Дуже сподобалось, що після себе залишили порядок, нічого не розкурочили на ділянці. Рекомендую!',
    },
    {
      name: 'Марія',
      location: 'Брюховичі',
      rating: 5,
      text: 'Довго шукали надійну компанію. BurExpert порадили сусіди. Зробили все під ключ — від буріння до заведення води в будинок. Дали гарантію, все працює як годинник.',
    },
    {
      name: 'Ігор',
      location: 'Сокільники',
      rating: 5,
      text: 'Адекватні ціни і професійний підхід. Приїхали, поміряли, пояснили що до чого. Бурили малогабаритною установкою, бо мало місця. Все чітко, дякую за роботу!',
    }
  ];

  return (
    <section className="reviews" id="reviews" aria-label="Відгуки клієнтів">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Що кажуть <span className="highlight">наші клієнти</span>
          </h2>
          <p className="section-subtitle">
            Ми цінуємо довіру кожного клієнта і завжди працюємо на результат
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, i) => (
            <div className="review-card animate-on-scroll" key={i}>
              <div className="review-stars">
                {'★'.repeat(review.rating)}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">
                <div className="review-avatar">{review.name.charAt(0)}</div>
                <div>
                  <h4>{review.name}</h4>
                  <span>{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
