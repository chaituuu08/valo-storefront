import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

function Hero() {
  const handleScrollToCatalog = () => {
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        {/* Decorative Badge tag */}
        <div className="hero-tag">
          <Sparkles size={14} fill="currentColor" />
          <span>Experience the Future of Gear</span>
        </div>

        {/* Hero Title */}
        <h1>
          Elevate Your Digital Space<br />
          With <span>Premium Hardware</span>
        </h1>

        {/* Hero Description */}
        <p>
          Curated, high-performance electronics and lifestyle accessories built with obsidian glass designs and next-generation engineering.
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={handleScrollToCatalog}>
            Explore Catalog
            <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" onClick={() => window.open('https://github.com', '_blank')}>
            Learn Philosophy
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
