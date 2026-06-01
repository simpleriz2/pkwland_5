import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import collectionsData from '../data/collections.json';

export default function Collections() {
  return (
    <div id="collections-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Коллекции</span>
          </div>
          <h1 className="page-hero-title">Наши коллекции</h1>
        </div>
      </section>

      {/* Grid of collections */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="lead-text" style={{ marginBottom: '4rem' }}>
            Каждая мебельная коллекция Aurelia разработана с определенной философией комфорта и функциональности. Откройте для себя идеальный баланс между формой и материалом.
          </p>

          <div className="collection-grid" id="collections-list-grid">
            {collectionsData.map(col => (
              <div key={col.id} className="collection-card" style={{ height: '550px' }}>
                <img src={col.image} alt={col.title} className="collection-card-img" />
                <div className="collection-card-overlay" style={{ padding: '4rem' }}>
                  <h3 className="collection-card-title" style={{ fontSize: '2.5rem' }}>{col.title}</h3>
                  <p className="collection-card-desc" style={{ opacity: 1, height: 'auto', marginBottom: '2rem', display: 'block', transform: 'none' }}>
                    {col.description}
                  </p>
                  <Link 
                    to={`/products?collection=${col.id}`} 
                    className="btn-primary"
                    style={{ 
                      alignSelf: 'flex-start',
                      borderColor: 'var(--accent-gold)', 
                      backgroundColor: 'var(--accent-gold)',
                      color: '#FFFFFF',
                      fontSize: '0.75rem',
                      padding: '0.75rem 1.5rem'
                    }}
                  >
                    Смотреть предметы <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
