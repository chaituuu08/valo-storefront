import React from 'react';
import ProductCard from './ProductCard';
import { SlidersHorizontal } from 'lucide-react';

const CATEGORIES = ["All", "Wearables", "Premium Tech", "Lifestyle"];

function ProductCatalog({ 
  products, 
  selectedCategory, 
  setSelectedCategory, 
  sortBy, 
  setSortBy, 
  onAddToCart, 
  onViewDetails 
}) {
  return (
    <section className="catalog-section" id="catalog">
      <div className="container">
        
        {/* Catalog Navigation & Sort Controls */}
        <div className="catalog-header">
          {/* Category Tabs */}
          <div className="category-tabs">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="catalog-sort">
            <SlidersHorizontal size={16} className="text-secondary" />
            <span>Sort by:</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured Gear</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>
        </div>

        {/* Catalog Grid */}
        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
            <h3 style={{ marginBottom: '10px' }}>No items match your criteria</h3>
            <p>Try resetting the search or category filters to explore the store.</p>
          </div>
        )}

      </div>
    </section>
  );
}

export default ProductCatalog;
