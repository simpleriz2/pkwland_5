import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const hasAltImage = product.images && product.images.length > 1;

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-card-${product.id}`}>
      <div className="product-card-img-wrapper">
        {product.featured && <div className="product-card-badge">Эксклюзив</div>}
        <img
          src={product.images[0]}
          alt={product.title}
          className="product-card-img main-img"
          loading="lazy"
        />
        {hasAltImage && (
          <img
            src={product.images[1]}
            alt={`${product.title} альтернативный вид`}
            className="product-card-img alt-img"
            loading="lazy"
          />
        )}
      </div>
      <div className="product-card-info">
        <div className="product-card-meta">
          <span>{product.category}</span>
        </div>
        <h3 className="product-card-title">{product.title}</h3>
        <span className="product-card-price">{product.price}</span>
      </div>
    </Link>
  );
}
