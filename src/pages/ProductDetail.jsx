import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Check, MessageSquare } from 'lucide-react';
import productsData from '../data/products.json';
import collectionsData from '../data/collections.json';
import materialsData from '../data/materials.json';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  const [zoomStyle, setZoomStyle] = useState({
    transformOrigin: 'center center',
    transform: 'scale(1)'
  });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center center',
      transform: 'scale(1)'
    });
  };
  
  // Inquiry form states
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  useEffect(() => {
    const foundProduct = productsData.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setActiveImageIndex(0);
      window.scrollTo(0, 0);
    } else {
      // Product not found, redirect to 404
      navigate('/404', { replace: true });
    }
  }, [id, navigate]);

  if (!product) return null;

  // Find collection details
  const collectionInfo = collectionsData.find(c => c.id === product.collection);

  // Find materials details for the product
  const productMaterials = materialsData.filter(m => product.materials.includes(m.id));

  // Get related products (same collection, excluding current product)
  const relatedProducts = productsData
    .filter(p => p.collection === product.collection && p.id !== product.id)
    .slice(0, 3);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (inquiryName.trim() && inquiryPhone.trim()) {
      setIsInquiryOpen(false);
      setShowSuccessToast(true);
      setInquiryName('');
      setInquiryPhone('');
      setTimeout(() => setShowSuccessToast(false), 4000);
    }
  };

  return (
    <div id="product-detail-page">
      {/* Inner Hero Breadcrumbs */}
      <section className="page-hero" style={{ padding: '8rem 0 2rem 0', marginBottom: '4rem' }}>
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/products">Каталог</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">{product.title}</span>
          </div>
        </div>
      </section>

      {/* Main PDP Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="pdp-layout">
            
            {/* Gallery Column */}
            <div className="pdp-gallery" id="pdp-gallery-box">
              <div 
                className="pdp-main-image"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={product.title} 
                  id="pdp-main-image-display" 
                  style={{
                    ...zoomStyle,
                    transition: zoomStyle.transform === 'scale(1)'
                      ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), transform-origin 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
                      : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
                  }}
                />
              </div>
              
              {product.images.length > 1 && (
                <div className="pdp-thumbnails">
                  {product.images.map((img, idx) => (
                    <div 
                      key={idx}
                      className={`pdp-thumb ${activeImageIndex === idx ? 'active' : ''}`}
                      onClick={() => setActiveImageIndex(idx)}
                    >
                      <img src={img} alt={`Ракурс ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info / Spec Column */}
            <div className="pdp-info" id="pdp-info-box">
              <span className="pdp-category">{product.category}</span>
              <h1 className="pdp-title">{product.title}</h1>
              
              <div className="pdp-price">{product.price}</div>
              
              <p className="pdp-desc">{product.description}</p>

              {/* Specifications Table */}
              <div className="pdp-spec-table">
                <div className="pdp-spec-row">
                  <span className="pdp-spec-label">Размеры</span>
                  <span className="pdp-spec-value">{product.dimensions}</span>
                </div>
                
                <div className="pdp-spec-row">
                  <span className="pdp-spec-label">Коллекция</span>
                  <span className="pdp-spec-value">
                    <Link to={`/products?collection=${product.collection}`} style={{ color: 'var(--accent-gold)', borderBottom: '1px solid transparent' }} className="btn-link">
                      {collectionInfo ? collectionInfo.title : product.collection}
                    </Link>
                  </span>
                </div>

                <div className="pdp-spec-row">
                  <span className="pdp-spec-label">Материалы</span>
                  <span className="pdp-spec-value">
                    {productMaterials.map((mat, idx) => (
                      <span key={mat.id}>
                        <Link to="/materials" style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)' }}>
                          {mat.title}
                        </Link>
                        {idx < productMaterials.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </span>
                </div>

                <div className="pdp-spec-row">
                  <span className="pdp-spec-label">Доступные цвета</span>
                  <span className="pdp-spec-value">
                    {product.colors.join(', ')}
                  </span>
                </div>
              </div>

              {/* Non-ecommerce action button */}
              <button 
                onClick={() => setIsInquiryOpen(true)} 
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                id="btn-product-inquiry"
              >
                <MessageSquare size={18} /> Запросить информацию
              </button>
              
              <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Индивидуальное изготовление под размеры клиента • Срок 4-6 недель
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
          <div className="container">
            <h2 className="section-title text-center" style={{ margin: '0 auto 3rem auto' }}>Рекомендуемые предметы</h2>
            <div className="products-grid" id="pdp-related-grid">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inquiry Dialog (Modal) */}
      <div className={`modal-backdrop ${isInquiryOpen ? 'open' : ''}`} id="inquiry-modal">
        <div className="modal-window">
          <h3 className="modal-title">Запрос по предмету</h3>
          <p className="modal-text" style={{ fontSize: '0.925rem' }}>
            Оставьте ваши контактные данные, и дизайнер бренда Aurelia свяжется с вами, чтобы обсудить детали заказа, варианты отделки и размеры для: <br/>
            <strong>{product.title}</strong>
          </p>

          <form onSubmit={handleInquirySubmit} id="product-inquiry-form">
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Ваше имя</label>
              <input
                type="text"
                className="form-input"
                required
                value={inquiryName}
                onChange={(e) => setInquiryName(e.target.value)}
                placeholder="Александр"
                id="inquiry-name-field"
              />
            </div>
            
            <div className="form-group" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
              <label className="form-label">Телефон для связи</label>
              <input
                type="tel"
                className="form-input"
                required
                value={inquiryPhone}
                onChange={(e) => setInquiryPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                id="inquiry-phone-field"
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                type="button" 
                onClick={() => setIsInquiryOpen(false)} 
                className="btn-secondary" 
                style={{ flex: 1, padding: '0.75rem 0', justifyContent: 'center' }}
                id="btn-inquiry-cancel"
              >
                Отмена
              </button>
              <button 
                type="submit" 
                className="btn-primary" 
                style={{ flex: 1, padding: '0.75rem 0', justifyContent: 'center', borderColor: 'var(--accent-gold)', backgroundColor: 'var(--accent-gold)' }}
                id="btn-inquiry-submit"
              >
                Отправить
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Toast */}
      <div className={`toast-overlay ${showSuccessToast ? 'show' : ''}`} id="inquiry-toast">
        <Check size={18} style={{ color: 'var(--accent-gold)' }} />
        <span>Запрос отправлен. Дизайнер свяжется с вами в течение часа.</span>
      </div>
    </div>
  );
}
