import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import journalData from '../data/journal.json';

export default function JournalCatalog() {
  const [activeCategory, setActiveCategory] = useState('Все');

  const categories = ['Все', 'Материалы', 'Интерьеры', 'Освещение'];

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'Все') return journalData;
    return journalData.filter(a => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div id="journal-catalog-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Журнал</span>
          </div>
          <h1 className="page-hero-title">Журнал Aurelia</h1>
        </div>
      </section>

      {/* Articles Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* Category Tabs */}
          <div className="chip-group" style={{ marginBottom: '4rem', justifyContent: 'center' }} id="journal-category-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`chip ${activeCategory === cat ? 'active' : ''}`}
                style={{ padding: '0.75rem 1.5rem', fontSize: '0.8125rem' }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filteredArticles.length > 0 ? (
            <div className="journal-grid" id="journal-articles-list">
              {filteredArticles.map(article => (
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
                      Читать подробнее <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center" style={{ padding: '4rem 0', color: 'var(--text-secondary)' }}>
              Статей в данной категории пока нет.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
