import { Link } from 'react-router-dom';
import { ArrowRight, Box } from 'lucide-react';
import materialsData from '../data/materials.json';
import productsData from '../data/products.json';

export default function MaterialsCatalog() {
  return (
    <div id="materials-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Материалы</span>
          </div>
          <h1 className="page-hero-title">Материалы бренда</h1>
        </div>
      </section>

      {/* Materials Description */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="lead-text" style={{ marginBottom: '5rem' }}>
            Aurelia Furniture делает акцент на честности материалов. Мы отбираем лучшее экологичное сырье и обрабатываем его с глубоким уважением к его природной структуре.
          </p>

          <div className="materials-grid" id="materials-list-box">
            {materialsData.map(mat => {
              // Find products that use this material
              const matchingProducts = productsData
                .filter(p => p.materials.includes(mat.id))
                .slice(0, 3);

              return (
                <div key={mat.id} className="material-card" id={`material-card-${mat.id}`}>
                  <div className="material-card-img-wrapper">
                    <img src={mat.image} alt={mat.title} className="material-card-img" />
                  </div>
                  
                  <h2 className="material-card-title">{mat.title}</h2>
                  <p className="material-card-desc">{mat.description}</p>
                  
                  {/* Material Properties */}
                  <div className="material-properties">
                    <h4 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
                      Свойства и особенности
                    </h4>
                    {mat.properties.map((prop, idx) => (
                      <div key={idx} className="material-prop-item">
                        <span className="material-prop-bullet"></span>
                        <span>{prop}</span>
                      </div>
                    ))}
                  </div>

                  {/* Matching Products Links */}
                  {matchingProducts.length > 0 && (
                    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                      <h4 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Box size={14} /> Мебель из этого материала:
                      </h4>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {matchingProducts.map(p => (
                          <Link 
                            key={p.id} 
                            to={`/product/${p.id}`}
                            className="btn-link"
                            style={{ fontSize: '0.8125rem', textTransform: 'none', fontWeight: 500 }}
                          >
                            {p.title} <ArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
