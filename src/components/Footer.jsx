const PHONE = '+38 099 33 44 466'
const PHONE_LINK = 'tel:+380993344466'

export default function Footer() {
  return (
    <>
      <section className="cta" id="contact">
        <div className="container">
          <div className="cta-card animate-on-scroll">
            <h2>Потрібна свердловина?</h2>
            <p>
              Зателефонуйте нам прямо зараз, і ми безкоштовно проконсультуємо та
              розрахуємо вартість буріння на вашій ділянці!
            </p>
            <div className="cta-buttons">
              <a href={PHONE_LINK} className="btn btn-white btn-lg">
                Зателефонувати: {PHONE}
              </a>
              <a href="https://t.me/your_telegram" target="_blank" rel="noreferrer" className="btn btn-outline-white btn-lg">
                Написати в Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>
                <svg viewBox="0 0 36 36" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="18" fill="#0ea5e9" />
                  <path d="M18 8C18 8 11 16 11 21c0 3.87 3.13 7 7 7s7-3.13 7-7c0-5-7-13-7-13z" fill="white" />
                </svg>
                Burovik.top
              </h3>
              <p>
                Burovik.top – професійне буріння свердловин. 10 років досвіду.
                Надаємо повний комплекс послуг "під ключ": від підбору місця до запуску води.
              </p>
            </div>

            <div>
              <h4>Послуги</h4>
              <ul>
                <li><a href="#services">Буріння на пісок</a></li>
                <li><a href="#services">Артезіанські свердловини</a></li>
                <li><a href="#services">Облаштування свердловин</a></li>
                <li><a href="#services">Сервісне обслуговування</a></li>
              </ul>
            </div>

            <div>
              <h4>Компанія</h4>
              <ul>
                <li><a href="#hero">Головна</a></li>
                <li><a href="#advantages">Переваги</a></li>
                <li><a href="#process">Як ми працюємо</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4>Контакти</h4>
              <div className="footer-contact-item">
                <span className="icon">📞</span>
                <a href={PHONE_LINK}>{PHONE}</a>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📍</span>
                <span>м. Київ та Київська область</span>
              </div>
              <div className="footer-contact-item">
                <span className="icon">🕒</span>
                <span>Пн-Нд: 08:00 - 20:00</span>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} AquaBur - Буріння свердловин на воду. Всі права захищені.
          </div>
        </div>
      </footer>
    </>
  )
}
