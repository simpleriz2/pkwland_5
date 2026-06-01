import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setShowToast(true);
      setEmail('');
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  return (
    <>
      <footer className="footer" id="main-footer">
        <div className="container footer-grid">
          {/* Brand Col */}
          <div>
            <div className="footer-brand-title">AURELIA<span>.</span></div>
            <p className="footer-brand-desc">
              Премиальные мебельные коллекции, созданные подчеркивать индивидуальность вашего пространства с помощью естественной красоты материалов.
            </p>
          </div>

          {/* Collection Links Col */}
          <div>
            <div className="footer-title">Коллекции</div>
            <ul className="footer-links">
              <li><Link to="/products?collection=living-room" className="footer-link">Гостиная</Link></li>
              <li><Link to="/products?collection=bedroom" className="footer-link">Спальня</Link></li>
              <li><Link to="/products?collection=dining" className="footer-link">Столовая</Link></li>
              <li><Link to="/products?collection=office" className="footer-link">Кабинет</Link></li>
              <li><Link to="/products?collection=lighting" className="footer-link">Освещение</Link></li>
            </ul>
          </div>

          {/* Info Links Col */}
          <div>
            <div className="footer-title">Информация</div>
            <ul className="footer-links">
              <li><Link to="/about" className="footer-link">О бренде</Link></li>
              <li><Link to="/materials" className="footer-link">Материалы</Link></li>
              <li><Link to="/journal" className="footer-link">Журнал</Link></li>
              <li><Link to="/contact" className="footer-link">Контакты</Link></li>
              <li><Link to="/privacy" className="footer-link">Конфиденциальность</Link></li>
            </ul>
          </div>

          {/* Subscribe Col */}
          <div>
            <div className="footer-title">Подписка</div>
            <p className="footer-subscribe-desc">
              Подпишитесь на наши статьи и анонсы новых закрытых коллекций.
            </p>
            <form onSubmit={handleSubscribe} className="subscribe-form" id="footer-subscribe-form">
              <input
                type="email"
                className="subscribe-input"
                placeholder="Ваш e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                id="subscribe-email-field"
              />
              <button type="submit" className="subscribe-btn" id="btn-subscribe-submit">
                ОК
              </button>
            </form>
          </div>
        </div>

        <div className="container footer-bottom">
          <div>© {new Date().getFullYear()} Aurelia Furniture. Все права защищены.</div>
          <div>Разработано для ценителей премиального дизайна.</div>
        </div>
      </footer>

      {/* Toast Alert */}
      <div className={`toast-overlay ${showToast ? 'show' : ''}`} id="subscribe-toast">
        <Check size={18} style={{ color: 'var(--accent-gold)' }} />
        <span>Вы успешно подписались на рассылку Aurelia!</span>
      </div>
    </>
  );
}
