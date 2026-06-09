import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { ProductImage } from '../App';

function ProductCard({ product, onAddToCart, onViewDetails }) {
  // Render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} fill="currentColor" className="star-icon" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <span key={i} style={{ position: 'relative', display: 'inline-block', width: '14px', height: '14px' }}>
            <Star size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden', color: 'var(--warning)' }}>
              <Star size={14} fill="currentColor" />
            </span>
          </span>
        );
      } else {
        stars.push(<Star key={i} size={14} style={{ color: 'var(--text-muted)' }} key={i} />);
      }
    }
    return stars;
  };

  return (
    <div className="product-card glass-panel">
      {/* Product Tag */}
      {product.tag && <span className="product-badge">{product.tag}</span>}

      {/* Product Image / Graphic */}
      <div className="product-card-image" onClick={() => onViewDetails(product)} style={{ cursor: 'pointer' }}>
        <ProductImage type={product.imageType} />
      </div>

      {/* Product Meta */}
      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        
        <h3 className="product-card-title" onClick={() => onViewDetails(product)}>
          {product.name}
        </h3>

        {/* Ratings */}
        <div className="product-card-rating">
          <div className="rating-stars">{renderStars(product.rating)}</div>
          <span className="rating-count">({product.reviews})</span>
        </div>

        {/* Footer Actions */}
        <div className="product-card-footer">
          <span className="product-card-price">${product.price.toFixed(2)}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className="btn-icon" 
              onClick={() => onViewDetails(product)}
              aria-label="View Details"
            >
              <Eye size={16} />
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => onAddToCart(product)}
              style={{ padding: '10px 16px', borderRadius: 'var(--radius-sm)' }}
            >
              <ShoppingCart size={16} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
