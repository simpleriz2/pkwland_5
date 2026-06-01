import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import productsData from '../data/products.json';
import collectionsData from '../data/collections.json';
import materialsData from '../data/materials.json';
import journalData from '../data/journal.json';
import ProductCard from '../components/ProductCard';

export default function Home() {
  // Get featured products (first 4 items marked as featured)
  const featuredProducts = productsData.filter(p => p.featured).slice(0, 4);
  
  // Get latest 3 journal articles
  const latestArticles = journalData.slice(0, 3);

  return (
    <div id="home-page">
      {/* Hero Section */}
      <section className="hero" id="home-hero">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80" 
          alt="Премиальная гостиная Aurelia" 
          className="hero-background"
        />
        <div className="container">
          <div className="hero-content">
            <span className="section-subtitle" style={{ color: 'var(--accent-gold)' }}>Aurelia Furniture</span>
            <h1 className="hero-title">Эстетика подлинности</h1>
            <p className="hero-desc">
              Мебель ручной работы из благородных природных материалов. Создано подчеркивать уникальный характер вашего интерьера.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn-primary" id="hero-btn-catalog">
                Смотреть каталог
              </Link>
              <Link to="/collections" className="btn-secondary" id="hero-btn-collections">
                Коллекции
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Showcase */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }} id="home-collections">
        <div className="container">
          <span className="section-subtitle">Разделы</span>
          <h2 className="section-title">Авторские коллекции мебели</h2>
          <p className="lead-text">
            Каждая коллекция Aurelia представляет собой цельную экосистему для дома, где все элементы гармонируют по стилю, форме и фактуре.
          </p>

          <div className="collection-grid" id="home-collections-grid">
            {collectionsData.map(col => (
              <Link to={`/products?collection=${col.id}`} key={col.id} className="collection-card">
                <img src={col.image} alt={col.title} className="collection-card-img" />
                <div className="collection-card-overlay">
                  <h3 className="collection-card-title">{col.title}</h3>
                  <p className="collection-card-desc">{col.description}</p>
                  <span className="collection-card-link">
                    Перейти в коллекцию <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" id="home-featured">
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '3rem', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-subtitle">Бестселлеры</span>
              <h2 className="section-title" style={{ margin: 0 }}>Избранные предметы</h2>
            </div>
            <Link to="/products" className="btn-link" id="home-featured-view-all">
              Все товары <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid" id="home-featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Materials Promo */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }} id="home-materials">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80" 
              alt="Детали деревянной мебели" 
              style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }}
            />
          </div>
          <div>
            <span className="section-subtitle">Материалы</span>
            <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Тактильность и прочность натурального сырья</h2>
            <p className="lead-text" style={{ fontSize: '1rem', marginBottom: '2rem' }}>
              Мы не используем искусственные заменители и древесно-стружечные плиты. В основе мебели Aurelia — сертифицированный массив дуба, итальянский каррарский мрамор, мягкая анилиновая кожа и фактурный бельгийский текстиль букле.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              {materialsData.slice(0, 4).map(mat => (
                <span key={mat.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500, padding: '0.5rem 1rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></span>
                  {mat.title}
                </span>
              ))}
            </div>
            <Link to="/materials" className="btn-primary" id="home-materials-btn">
              Узнать о материалах
            </Link>
          </div>
        </div>
      </section>

      {/* Journal Section */}
      <section className="section" id="home-journal">
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '3rem', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-subtitle">Журнал</span>
              <h2 className="section-title" style={{ margin: 0 }}>Заметки об искусстве интерьера</h2>
            </div>
            <Link to="/journal" className="btn-link" id="home-journal-view-all">
              Читать журнал <ArrowRight size={16} />
            </Link>
          </div>

          <div className="journal-grid" id="home-journal-grid">
            {latestArticles.map(article => (
              <div key={article.id} className="journal-card">
                <div className="journal-card-img-wrapper">
                  <img src={article.image} alt={article.title} className="journal-card-img" />
                </div>
                <div className="journal-card-content">
                  <div className="journal-card-meta">
                    <span style={{ color: 'var(--accent-gold)' }}>{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="journal-card-title">{article.title}</h3>
                  <p className="journal-card-excerpt">{article.excerpt}</p>
                  <Link to={`/journal/${article.id}`} className="btn-link" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    Читать <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section text-center" style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }} id="home-cta">
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '800px' }}>
          <Sparkles size={32} style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem', display: 'inline-block' }} />
          <h2 className="serif-title" style={{ fontSize: '3.5rem', lineHeight: 1.2, marginBottom: '1.5rem', color: '#FFFFFF' }}>Индивидуальный подбор коллекций</h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.125rem', marginBottom: '3rem', fontWeight: 300 }}>
            Свяжитесь с нашими дизайнерами, чтобы составить индивидуальный проект меблировки вашего дома из коллекций Aurelia с учетом размеров, материалов и планировки.
          </p>
          <Link to="/contact" className="btn-primary" style={{ borderColor: 'var(--accent-gold)', backgroundColor: 'var(--accent-gold)', color: '#FFFFFF' }} id="home-cta-contact-btn">
            Связаться с дизайнером
          </Link>
        </div>
        <div 
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(184, 144, 71, 0.15) 0%, rgba(0,0,0,0) 80%)', pointerEvents: 'none' }}
        ></div>
      </section>
    </div>
  );
}
