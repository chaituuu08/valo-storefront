import React from 'react';
import { X, ShoppingCart, Star } from 'lucide-react';
import { ProductImage } from '../App';

function ProductDetailsModal({ product, onClose, onAddToCart }) {
  // Render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={16} fill="currentColor" style={{ color: 'var(--warning)' }} />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <span key={i} style={{ position: 'relative', display: 'inline-block', width: '16px', height: '16px' }}>
            <Star size={16} style={{ color: 'var(--text-muted)' }} />
            <span style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden', color: 'var(--warning)' }}>
              <Star size={16} fill="currentColor" />
            </span>
          </span>
        );
      } else {
        stars.push(<Star key={i} size={16} style={{ color: 'var(--text-muted)' }} key={i} />);
      }
    }
    return stars;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* Modal Container */}
      <div 
        className="modal-content glass-panel" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button className="btn-icon modal-close" onClick={onClose} aria-label="Close Details">
          <X size={18} />
        </button>

        {/* Inner layout split */}
        <div className="product-detail-layout">
          
          {/* Gallery representation */}
          <div className="product-detail-gallery">
            <ProductImage type={product.imageType} />
          </div>

          {/* Meta text and controls */}
          <div className="product-detail-meta">
            <span className="product-detail-tag">{product.category}</span>
            <h2 className="product-detail-title">{product.name}</h2>
            
            {/* Rating */}
            <div className="product-card-rating" style={{ marginBottom: '24px' }}>
              <div className="rating-stars">{renderStars(product.rating)}</div>
              <span className="rating-count" style={{ fontSize: '0.95rem' }}>
                {product.rating} / 5.0 Rating ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="product-detail-price">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p className="product-detail-desc">
              {product.description}
            </p>

            {/* Specifications sheet */}
            <div className="product-detail-specs">
              <h4 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--text-primary)' }}>Specifications</h4>
              {product.specs && product.specs.map((spec, index) => (
                <div className="spec-row" key={index}>
                  <span className="spec-name">{spec.name}</span>
                  <span className="spec-val">{spec.value}</span>
                </div>
              ))}
            </div>

            {/* Add to Cart button */}
            <button 
              className="btn btn-primary" 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              style={{ width: '100%', padding: '14px' }}
            >
              <ShoppingCart size={18} />
              Add to Shopping Cart
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;
