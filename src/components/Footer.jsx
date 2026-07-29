const PHONE = '098 629 2260'
const PHONE_LINK = 'tel:+380986292260'
const TG_LINK = 'https://t.me/+380986292260'

export default function Footer() {
  return (
    <>
      <section className="cta" id="contact" aria-label="Замовити буріння свердловини — зв'яжіться з нами">
        <div className="container">
          <div className="cta-card animate-on-scroll">
            <h2>Потрібна свердловина на воду?</h2>
            <p>
              Зателефонуйте нам прямо зараз, і ми безкоштовно проконсультуємо та
              розрахуємо вартість буріння свердловини на вашій ділянці у Львові та області!
            </p>
            <div className="cta-buttons">
              <a href={PHONE_LINK} className="btn btn-white btn-lg" aria-label="Зателефонувати для замовлення буріння">
                Зателефонувати: {PHONE}
              </a>
              <a href={TG_LINK} target="_blank" rel="noreferrer" className="btn btn-outline-white btn-lg" aria-label="Написати в Telegram для замовлення буріння">
                Написати в Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" role="contentinfo">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>
                <svg viewBox="0 0 36 36" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Логотип BurExpert">
                  <circle cx="18" cy="18" r="18" fill="#0ea5e9" />
                  <path d="M18 8C18 8 11 16 11 21c0 3.87 3.13 7 7 7s7-3.13 7-7c0-5-7-13-7-13z" fill="white" />
                </svg>
                BurExpert
              </h3>
              <p>
                Професійне буріння свердловин на воду у Львові та Львівській області під ключ. 
                Гарантія 5 років, сертифіковані матеріали, повний комплекс послуг.
              </p>
            </div>

            <nav aria-label="Послуги компанії">
              <h4>Послуги</h4>
              <ul>
                <li><a href="#services">Буріння свердловин</a></li>
                <li><a href="#services">Облаштування свердловин</a></li>
                <li><a href="#services">Монтаж обладнання</a></li>
              </ul>
            </nav>

            <nav aria-label="Навігація по сайту">
              <h4>Компанія</h4>
              <ul>
                <li><a href="#hero">Головна</a></li>
                <li><a href="#guarantee">Гарантії</a></li>
                <li><a href="#process">Як ми працюємо</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </nav>

            <div>
              <h4>Контакти</h4>
              <address>
                <div className="footer-contact-item">
                  <span className="icon" role="img" aria-label="Телефон">📞</span>
                  <a href={PHONE_LINK}>{PHONE}</a>
                </div>
                <div className="footer-contact-item">
                  <span className="icon" role="img" aria-label="Адреса">📍</span>
                  <span>м. Львів та Львівська область</span>
                </div>
                <div className="footer-contact-item">
                  <span className="icon" role="img" aria-label="Графік роботи">🕒</span>
                  <span>Пн-Нд: 08:00 - 20:00</span>
                </div>
              </address>
            </div>
          </div>
          
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} BurExpert — Буріння свердловин на воду у Львові. Всі права захищені.
          </div>
        </div>
      </footer>
    </>
  )
}
