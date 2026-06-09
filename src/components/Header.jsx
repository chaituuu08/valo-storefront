import React from 'react';
import { Search, ShoppingBag, Terminal } from 'lucide-react';

function Header({ searchQuery, setSearchQuery, cartCount, onCartOpen }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          {/* Brand Logo */}
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Terminal size={24} style={{ strokeWidth: 2.5, stroke: 'url(#grad-watch)' }} />
            <span>VALO</span>STORE
          </div>

          {/* Search Field */}
          <div className="search-bar">
            <Search size={18} className="text-secondary" />
            <input
              type="text"
              placeholder="Search products, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Action Navigation */}
          <div className="header-actions">
            <div className="cart-btn-wrapper">
              <button className="btn-icon" onClick={onCartOpen} aria-label="Open Cart">
                <ShoppingBag size={20} />
              </button>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
