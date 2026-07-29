export default function Gallery() {
  // Для початку використаємо заглушки (placeholders), 
  // які ви зможете замінити на реальні імена файлів з папки public/gallery/
  const photos = [
    { id: 1, src: '/gallery/image.webp', alt: 'Бурова установка та обсадні труби' },
    { id: 2, src: '/gallery/image (1).webp', alt: 'Процес буріння свердловини' },
    { id: 3, src: '/gallery/image (2).webp', alt: 'Монтаж гідроакумулятора' },
    { id: 4, src: '/gallery/image (3).webp', alt: 'Робота малогабаритної установки' },
    { id: 5, src: '/gallery/image (4).webp', alt: 'Бурова бригада в роботі' },
    { id: 6, src: '/gallery/image (5).webp', alt: 'Буріння біля приватного будинку' },
    { id: 7, src: '/gallery/image (6).webp', alt: 'Бурові роботи на ділянці' },
    { id: 8, src: '/gallery/image (7).webp', alt: 'Облаштування автоматики свердловини' },
  ];

  return (
    <section className="gallery" id="gallery" aria-label="Фото наших робіт">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Фото нашої <span className="highlight">роботи</span>
          </h2>
          <p className="section-subtitle">
            Перегляньте приклади наших виконаних об'єктів з буріння та облаштування свердловин.
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="gallery-item animate-on-scroll">
              <div className="gallery-img-wrapper">
                {/* Fallback to a placeholder color if image is not found, so you can see the layout */}
                <img 
                  src={photo.src} 
                  alt={photo.alt} 
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20400%20300%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_18965%20text%20%7B%20fill%3A%23aaaaaa%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A20pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_18965%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23eeeeee%22%3E%3C%2Frect%3E%3Ctext%20x%3D%22110%22%20y%3D%22160%22%3EФото%20%2B%20%D1%81%D1%8E%D0%B4%D0%B8%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E';
                  }}
                />
                <div className="gallery-overlay">
                  <span>{photo.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
