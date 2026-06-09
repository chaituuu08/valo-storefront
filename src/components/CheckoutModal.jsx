import React, { useState } from 'react';
import { X, Check, CreditCard, ShieldCheck, Truck } from 'lucide-react';

function CheckoutModal({ step, setStep, cart, onClearCart, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
  });

  const [errors, setErrors] = useState({});

  // Cost calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateShipping = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.address.trim()) newErrors.address = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP/Postal code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors = {};
    if (!formData.cardNumber.replace(/\s+/g, '').match(/^\d{16}$/)) {
      newErrors.cardNumber = 'Please enter a valid 16-digit card number';
    }
    if (!formData.expiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
      newErrors.expiry = 'Use MM/YY format';
    }
    if (!formData.cvv.match(/^\d{3,4}$/)) {
      newErrors.cvv = 'Enter 3 or 4-digit CVV';
    }
    if (!formData.cardName.trim()) {
      newErrors.cardName = 'Name on card is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep(1); // Go to payment
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      setStep(2); // Go to success
    }
  };

  const handleCompleteCheckout = () => {
    onClearCart();
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={step === 2 ? undefined : onClose}>
      <div 
        className="modal-content glass-panel checkout-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button (disabled on success screen) */}
        {step !== 2 && (
          <button className="btn-icon modal-close" onClick={onClose} aria-label="Close Checkout">
            <X size={18} />
          </button>
        )}

        {/* Step Nodes Header */}
        <div className="checkout-steps">
          <div className={`step-node ${step >= 0 ? (step > 0 ? 'completed' : 'active') : ''}`}>
            {step > 0 ? <Check size={14} /> : <Truck size={14} />}
          </div>
          <div className={`step-node ${step >= 1 ? (step > 1 ? 'completed' : 'active') : ''}`}>
            {step > 1 ? <Check size={14} /> : <CreditCard size={14} />}
          </div>
          <div className={`step-node ${step === 2 ? 'completed active' : ''}`}>
            <ShieldCheck size={14} />
          </div>
        </div>

        {/* Step content */}
        {step === 0 && (
          <div>
            <h2 style={{ marginBottom: '24px' }}>Shipping Details</h2>
            <form className="checkout-form" onSubmit={handleShippingSubmit}>
              <div className="form-group">
                <label>Recipient Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. john@example.com"
                />
                {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="e.g. 102 Science Park Ave"
                />
                {errors.address && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.address}</span>}
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Neo Tokyo"
                  />
                  {errors.city && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>ZIP / Postal Code</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    placeholder="e.g. 100-0001"
                  />
                  {errors.zip && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.zip}</span>}
                </div>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Total to Pay: <strong style={{ color: 'var(--text-primary)' }}>${total.toFixed(2)}</strong>
                </span>
                <button type="submit" className="btn btn-primary">
                  Proceed to Payment
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 style={{ marginBottom: '24px' }}>Secure Payment</h2>
            <form className="checkout-form" onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  placeholder="e.g. JOHN DOE"
                />
                {errors.cardName && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.cardName}</span>}
              </div>

              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 1234 5678"
                  maxLength="19"
                />
                {errors.cardNumber && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.cardNumber}</span>}
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Expiry (MM/YY)</label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                  {errors.expiry && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.expiry}</span>}
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="•••"
                    maxLength="4"
                  />
                  {errors.cvv && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.cvv}</span>}
                </div>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(0)} style={{ flex: 1 }}>
                  Back to Shipping
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Pay ${total.toFixed(2)}
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="success-screen">
            <div className="success-icon-wrapper">
              <Check size={40} style={{ strokeWidth: 3 }} />
            </div>
            <h2>Order Placed Successfully!</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto', fontSize: '0.95rem' }}>
              Thank you for shopping at ValoStore, <strong>{formData.name}</strong>. A mockup confirmation and shipping tracking link has been sent to <strong>{formData.email}</strong>.
            </p>
            <button 
              className="btn btn-primary" 
              onClick={handleCompleteCheckout}
              style={{ marginTop: '16px', padding: '12px 36px' }}
            >
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default CheckoutModal;
