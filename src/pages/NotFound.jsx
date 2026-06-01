import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex-center" style={{ minHeight: '80vh', flexDirection: 'column', textAlign: 'center', padding: '0 2rem' }} id="not-found-page">
      <Compass size={64} style={{ color: 'var(--accent-gold)', marginBottom: '2rem' }} />
      <h1 className="serif-title" style={{ fontSize: '6rem', lineHeight: 1, margin: 0 }}>404</h1>
      <h2 className="serif-title" style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Страница не найдена</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '500px', marginBottom: '3rem' }}>
        Запрошенная вами страница не существует, удалена или временно недоступна. Попробуйте вернуться на главную страницу или перейти в каталог продукции.
      </p>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/" className="btn-primary" id="btn-404-home">
          На главную
        </Link>
        <Link to="/products" className="btn-secondary" id="btn-404-catalog">
          В каталог
        </Link>
      </div>
    </div>
  );
}
