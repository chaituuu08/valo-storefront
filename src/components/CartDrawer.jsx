import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { ProductImage } from '../App';

function CartDrawer({ cart, onClose, onUpdateQty, onRemoveItem, onCheckout }) {
  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : (subtotal === 0 ? 0 : 15);
  const total = subtotal + shipping;

  return (
    <>
      {/* Backdrop */}
      <div className="cart-backdrop" onClick={onClose}></div>

      {/* Drawer */}
      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-header">
          <h2>
            <ShoppingBag size={22} className="text-primary" />
            Shopping Cart
          </h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close Cart">
            <X size={18} />
          </button>
        </div>

        {/* Content list */}
        <div className="cart-items">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div className="cart-item" key={item.product.id}>
                {/* Item Thumbnail */}
                <div className="cart-item-image">
                  <ProductImage type={item.product.imageType} />
                </div>

                {/* Details */}
                <div className="cart-item-details">
                  <div>
                    <h3 className="cart-item-name">{item.product.name}</h3>
                    <span className="cart-item-price">${item.product.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity and Delete */}
                  <div className="cart-item-controls">
                    <div className="quantity-selector">
                      <button 
                        className="qty-btn" 
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>{item.quantity}</span>
                      <button 
                        className="qty-btn" 
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      className="qty-btn" 
                      onClick={() => onRemoveItem(item.product.id)}
                      style={{ color: 'var(--danger)', marginLeft: '12px' }}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="cart-empty">
              <ShoppingBag size={48} style={{ opacity: 0.3 }} />
              <p>Your shopping cart is empty</p>
              <button className="btn btn-secondary" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer Summary (Only visible if items exist) */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span className="text-secondary">Subtotal</span>
              <span style={{ fontWeight: '600' }}>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span className="text-secondary">Shipping</span>
              <span style={{ fontWeight: '600' }}>
                {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button 
              className="btn btn-primary" 
              onClick={onCheckout}
              style={{ width: '100%', marginTop: '20px' }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
