import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import CartDrawer from './components/CartDrawer';
import ProductDetailsModal from './components/ProductDetailsModal';
import CheckoutModal from './components/CheckoutModal';

// Futuristic SVG Components for high-fidelity self-contained styling
export const ProductImage = ({ type, className = "" }) => {
  const gradients = {
    watch: ['#6366f1', '#a855f7'],
    headphones: ['#3b82f6', '#8b5cf6'],
    keyboard: ['#ec4899', '#f43f5e'],
    flask: ['#14b8a6', '#0ea5e9'],
    speaker: ['#f59e0b', '#d97706'],
    mouse: ['#10b981', '#059669']
  };

  const currentGrad = gradients[type] || ['#6366f1', '#a855f7'];

  return (
    <svg 
      viewBox="0 0 200 200" 
      className={`product-svg-art ${className}`} 
      style={{ width: '100%', height: '100%', maxHeight: '200px' }}
    >
      <defs>
        <linearGradient id={`grad-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={currentGrad[0]} />
          <stop offset="100%" stopColor={currentGrad[1]} />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background radial glow */}
      <circle cx="100" cy="100" r="75" fill={`url(#grad-${type})`} opacity="0.1" />

      {type === 'watch' && (
        <g>
          {/* Straps */}
          <rect x="85" y="10" width="30" height="180" rx="6" fill="#1e293b" />
          <rect x="85" y="10" width="30" height="180" rx="6" fill="url(#grad-watch)" opacity="0.15" />
          {/* Body */}
          <rect x="65" y="65" width="70" height="70" rx="20" fill="#0f172a" stroke="url(#grad-watch)" strokeWidth="3" />
          {/* Bezel accent */}
          <circle cx="100" cy="100" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
          {/* Inner ring */}
          <circle cx="100" cy="100" r="22" fill="none" stroke="url(#grad-watch)" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset="25" />
          {/* Interactive digital readouts */}
          <text x="100" y="96" fill="#f8fafc" fontSize="10" fontWeight="800" textAnchor="middle" fontFamily="Outfit">09:42</text>
          <text x="100" y="108" fill="#818cf8" fontSize="7" fontWeight="600" textAnchor="middle" fontFamily="Inter">12,480 STPS</text>
          <circle cx="100" cy="116" r="3" fill="#10b981" />
        </g>
      )}

      {type === 'headphones' && (
        <g>
          {/* Headband arch */}
          <path d="M50 110 A60 60 0 0 1 150 110" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
          <path d="M55 110 A55 55 0 0 1 145 110" fill="none" stroke="url(#grad-headphones)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          {/* Left Earcup */}
          <rect x="40" y="95" width="22" height="44" rx="11" fill="url(#grad-headphones)" />
          <rect x="44" y="100" width="14" height="34" rx="7" fill="#0f172a" />
          {/* Right Earcup */}
          <rect x="138" y="95" width="22" height="44" rx="11" fill="url(#grad-headphones)" />
          <rect x="142" y="100" width="14" height="34" rx="7" fill="#0f172a" />
          {/* Sound waves overlay */}
          <path d="M20 100 A30 30 0 0 0 20 130" fill="none" stroke="url(#grad-headphones)" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
          <path d="M15 90 A45 45 0 0 0 15 140" fill="none" stroke="url(#grad-headphones)" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
          <path d="M180 100 A30 30 0 0 1 180 130" fill="none" stroke="url(#grad-headphones)" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
          <path d="M185 90 A45 45 0 0 1 185 140" fill="none" stroke="url(#grad-headphones)" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
        </g>
      )}

      {type === 'keyboard' && (
        <g>
          {/* Base */}
          <rect x="40" y="75" width="120" height="60" rx="8" fill="#1e293b" stroke="url(#grad-keyboard)" strokeWidth="2" />
          <rect x="44" y="79" width="112" height="52" rx="6" fill="#0f172a" />
          {/* Key Grid Matrix (Representational) */}
          {/* Row 1 */}
          <rect x="48" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.9" />
          <rect x="62" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.8" />
          <rect x="76" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.8" />
          <rect x="90" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.8" />
          <rect x="104" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.8" />
          <rect x="118" y="85" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.8" />
          <rect x="132" y="85" width="20" height="8" rx="2" fill="#334155" />
          
          {/* Row 2 */}
          <rect x="48" y="97" width="15" height="8" rx="2" fill="#334155" />
          <rect x="67" y="97" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.85" />
          <rect x="81" y="97" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.75" />
          <rect x="95" y="97" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.75" />
          <rect x="109" y="97" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.85" />
          <rect x="123" y="97" width="10" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.9" />
          <rect x="137" y="97" width="15" height="8" rx="2" fill="#334155" />

          {/* Row 3 - Spacebar */}
          <rect x="48" y="109" width="12" height="8" rx="2" fill="#334155" />
          <rect x="64" y="109" width="10" height="8" rx="2" fill="#334155" />
          <rect x="78" y="109" width="44" height="8" rx="2" fill="url(#grad-keyboard)" opacity="0.95" />
          <rect x="126" y="109" width="10" height="8" rx="2" fill="#334155" />
          <rect x="140" y="109" width="12" height="8" rx="2" fill="#334155" />

          {/* Underglow glow reflection */}
          <rect x="46" y="121" width="108" height="4" rx="2" fill="url(#grad-keyboard)" opacity="0.6" filter="url(#glow)" />
        </g>
      )}

      {type === 'flask' && (
        <g>
          {/* Flask Body */}
          <rect x="75" y="45" width="50" height="120" rx="15" fill="#0f172a" stroke="url(#grad-flask)" strokeWidth="3.5" />
          <rect x="75" y="45" width="50" height="120" rx="15" fill="url(#grad-flask)" opacity="0.08" />
          
          {/* Metal Band Accents */}
          <rect x="75" y="70" width="50" height="4" fill="url(#grad-flask)" opacity="0.4" />
          <rect x="75" y="130" width="50" height="4" fill="url(#grad-flask)" opacity="0.4" />

          {/* Cap */}
          <rect x="85" y="25" width="30" height="20" rx="4" fill="url(#grad-flask)" />
          <rect x="88" y="28" width="24" height="14" rx="2" fill="#1e293b" />

          {/* LED Ring indicator */}
          <ellipse cx="100" cy="85" rx="10" ry="3" fill="none" stroke="url(#grad-flask)" strokeWidth="2" filter="url(#glow)" />
          <circle cx="100" cy="85" r="1.5" fill="#14b8a6" />
          
          {/* Floating water droplets */}
          <circle cx="60" cy="80" r="2.5" fill="#0ea5e9" opacity="0.6" />
          <circle cx="145" cy="115" r="1.5" fill="#0ea5e9" opacity="0.4" />
        </g>
      )}

      {type === 'speaker' && (
        <g>
          {/* Body */}
          <rect x="65" y="40" width="70" height="120" rx="35" fill="#0f172a" stroke="url(#grad-speaker)" strokeWidth="3" />
          <rect x="65" y="40" width="70" height="120" rx="35" fill="url(#grad-speaker)" opacity="0.05" />

          {/* Grid mesh texture (vertical lines) */}
          <line x1="78" y1="75" x2="78" y2="125" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <line x1="86" y1="70" x2="86" y2="130" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <line x1="94" y1="68" x2="94" y2="132" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <line x1="102" y1="68" x2="102" y2="132" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <line x1="110" y1="70" x2="110" y2="130" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <line x1="118" y1="75" x2="118" y2="125" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

          {/* Sound waves glow top */}
          <ellipse cx="100" cy="40" rx="28" ry="8" fill="url(#grad-speaker)" filter="url(#glow)" opacity="0.6" />
          <ellipse cx="100" cy="40" rx="20" ry="5" fill="#0f172a" />
          
          {/* Center active light bar */}
          <line x1="85" y1="100" x2="115" y2="100" stroke="url(#grad-speaker)" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow)" />
        </g>
      )}

      {type === 'mouse' && (
        <g>
          {/* Silhouette */}
          <path d="M70 140 C70 90, 80 50, 100 50 C120 50, 130 90, 130 140 C130 155, 120 165, 100 165 C80 165, 70 155, 70 140 Z" fill="#0f172a" stroke="url(#grad-mouse)" strokeWidth="3" />
          
          {/* Grip detail lines */}
          <path d="M72 110 C76 120, 76 130, 72 140" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
          <path d="M128 110 C124 120, 124 130, 128 140" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
          
          {/* Left/Right click split */}
          <line x1="100" y1="50" x2="100" y2="100" stroke="url(#grad-mouse)" strokeWidth="1.5" />

          {/* Illuminated Scroll wheel */}
          <rect x="97" y="65" width="6" height="18" rx="3" fill="url(#grad-mouse)" filter="url(#glow)" />
          
          {/* Side Logo glow light */}
          <path d="M96 125 L104 125 L97 132 L103 138 L96 138" fill="none" stroke="url(#grad-mouse)" strokeWidth="2" strokeLinejoin="bevel" opacity="0.8" />
        </g>
      )}
    </svg>
  );
};

const MOCK_PRODUCTS_FALLBACK = [
  {
    id: 1,
    name: "AeroPulse Watch",
    category: "Wearables",
    price: 299.00,
    rating: 4.8,
    reviews: 142,
    imageType: "watch",
    tag: "Best Seller",
    description: "Premium smartwatch featuring an elegant curved AMOLED display, advanced multi-sport biometric sensors, blood oxygen tracking, sleep analytics, and an exceptional 7-day battery life with supercharge capabilities.",
    specs: [
      { name: "Display", value: "1.43\" Curved AMOLED" },
      { name: "Battery Life", value: "Up to 7 Days" },
      { name: "Water Resistance", value: "5 ATM (50m)" },
      { name: "Sensors", value: "PPG Heart Rate, SpO2, Accelerometer" }
    ]
  },
  {
    id: 2,
    name: "OmniSound Max Headphones",
    category: "Premium Tech",
    price: 349.00,
    rating: 4.9,
    reviews: 98,
    imageType: "headphones",
    tag: "Editor's Choice",
    description: "Studio-grade active noise canceling headphones featuring custom-tuned 40mm dynamic drivers, dynamic spatial head tracking, premium memory foam earcups, and an immersive sound stage engineered for pure acoustic clarity.",
    specs: [
      { name: "Driver Size", value: "40mm Dynamic Drivers" },
      { name: "ANC Depth", value: "Up to -42dB Active Cancel" },
      { name: "Battery Time", value: "45 Hours (ANC Off)" },
      { name: "Connectivity", value: "Bluetooth 5.3 & Ultra Low Latency Wireless" }
    ]
  },
  {
    id: 3,
    name: "NovaKey Zero Keyboard",
    category: "Premium Tech",
    price: 189.00,
    rating: 4.7,
    reviews: 64,
    imageType: "keyboard",
    tag: "New Arrival",
    description: "An ultra-compact 75% layout hot-swappable mechanical keyboard equipped with custom factory-lubed linear switches, noise-dampening case foam layers, premium PBT doubleshot keycaps, and customizable per-key dynamic RGB underglow.",
    specs: [
      { name: "Layout Style", value: "75% ANSI Compact Form" },
      { name: "Switch Type", value: "Custom Linear (Pre-lubed)" },
      { name: "Keycap Material", value: "Double-shot PBT Keycaps" },
      { name: "Hot-swap Profile", value: "3-pin / 5-pin Sockets" }
    ]
  },
  {
    id: 4,
    name: "Terra Flask Lite",
    category: "Lifestyle",
    price: 49.00,
    rating: 4.6,
    reviews: 215,
    imageType: "flask",
    tag: "Eco Friendly",
    description: "Smart, double-walled vacuum-insulated water bottle made from premium 18/8 food-grade stainless steel. Features a cap-integrated UV-C purification light that sanitizes water in 60 seconds, and a temperature indicator touch screen.",
    specs: [
      { name: "Volume", value: "650 ml / 22 oz" },
      { name: "Sanitization", value: "UV-C LED (99.9% Efficacy)" },
      { name: "Thermal Retention", value: "24h Cold / 12h Hot" },
      { name: "Material", value: "18/8 Double Wall Stainless Steel" }
    ]
  },
  {
    id: 5,
    name: "Lumina Glow Pod",
    category: "Lifestyle",
    price: 129.00,
    rating: 4.5,
    reviews: 83,
    imageType: "speaker",
    tag: "Trending",
    description: "Compact smart-speaker delivering 360-degree high-fidelity acoustics. Integrates a state-of-the-art visual projector creating atmospheric room-wide patterns synced to your tracks, plus native voice assistant support.",
    specs: [
      { name: "Acoustics", value: "360° Omnidirectional Audio" },
      { name: "Projection Modality", value: "Full-RGB LED Lens Module" },
      { name: "Smart Sync", value: "AirPlay 2, Spotify Connect, Alexa" },
      { name: "Output Power", value: "30W Peak Power System" }
    ]
  },
  {
    id: 6,
    name: "Apex Wireless Mouse",
    category: "Premium Tech",
    price: 99.00,
    rating: 4.8,
    reviews: 110,
    imageType: "mouse",
    tag: "Speed Winner",
    description: "An ergonomic ultra-lightweight wireless gaming mouse designed for swift precision tracking. Employs a state-of-the-art 32,000 DPI sensor, custom optical mouse switches rated for 90M clicks, and high-frequency wireless polling.",
    specs: [
      { name: "Resolution", value: "32,000 DPI Optical Sensor" },
      { name: "Weight Profile", value: "58 Grams Ultra-lightweight" },
      { name: "Switch Lifespan", value: "90 Million Click Optical" },
      { name: "Polling Rate", value: "Up to 4,000Hz Support" }
    ]
  }
];

function App() {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [activeProduct, setActiveProduct] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(null); // null, 0 (shipping), 1 (payment), 2 (success)
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Network response error');
        return res.json();
      })
      .then((data) => {
        setProductsList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load live product catalog:", err);
        setError("Could not load products database. Reverting to local fallback data.");
        setProductsList(MOCK_PRODUCTS_FALLBACK);
        setLoading(false);
      });
  }, []);

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    // Visual cart feedback
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId, amount) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + amount;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleStartCheckout = () => {
    if (cart.length > 0) {
      setCartOpen(false);
      setCheckoutStep(0);
    }
  };

  // Filter & Sort computation
  const filteredProducts = productsList.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // Default Featured (keeps array order)
  });

  const cartTotalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-layout">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        cartCount={cartTotalItems} 
        onCartOpen={() => setCartOpen(true)} 
      />
      
      <main>
        <Hero />
        
        <ProductCatalog
          products={sortedProducts}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onAddToCart={handleAddToCart}
          onViewDetails={setActiveProduct}
        />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-logo">
            <span>VALO</span>STORE
          </div>
          <p>© {new Date().getFullYear()} ValoStore Inc. Built with React, Vite and Premium glassmorphism. All rights reserved.</p>
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onCheckout={handleStartCheckout}
        />
      )}

      {/* Product Detail Popup Overlay */}
      {activeProduct && (
        <ProductDetailsModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Mock Step-by-Step Checkout Modal */}
      {checkoutStep !== null && (
        <CheckoutModal
          step={checkoutStep}
          setStep={setCheckoutStep}
          cart={cart}
          onClearCart={handleClearCart}
          onClose={() => setCheckoutStep(null)}
        />
      )}
    </div>
  );
}

export default App;
