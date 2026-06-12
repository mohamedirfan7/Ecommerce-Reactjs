import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Checkout = () => {
  const { cart, user, getSubtotal, getDiscount, getShippingCost, getTax, getTotal, placeOrder, addToast } = useShop();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  // Shipping details state
  const [shippingDetails, setShippingDetails] = useState({
    fullName: user ? user.name : '',
    email: user ? user.email : '',
    address: user ? user.address : '',
    city: '',
    zipCode: '',
    phone: user ? user.phone : ''
  });

  // Payment details state
  const [paymentDetails, setPaymentDetails] = useState({
    cardName: user ? user.name : '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    
    // Shipping validation
    if (!shippingDetails.fullName.trim()) tempErrors.fullName = 'Full Name is required.';
    if (!shippingDetails.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(shippingDetails.email)) {
      tempErrors.email = 'Email address is invalid.';
    }
    if (!shippingDetails.address.trim()) tempErrors.address = 'Address is required.';
    if (!shippingDetails.city.trim()) tempErrors.city = 'City is required.';
    if (!shippingDetails.zipCode.trim()) tempErrors.zipCode = 'Postal Code is required.';
    if (!shippingDetails.phone.trim()) tempErrors.phone = 'Phone number is required.';

    // Payment validation
    if (!paymentDetails.cardName.trim()) tempErrors.cardName = 'Name on card is required.';
    
    const cleanCardNum = paymentDetails.cardNumber.replace(/\s+/g, '');
    if (!cleanCardNum) {
      tempErrors.cardNumber = 'Card number is required.';
    } else if (cleanCardNum.length < 13 || cleanCardNum.length > 19) {
      tempErrors.cardNumber = 'Card number is invalid.';
    }

    if (!paymentDetails.expDate.trim()) {
      tempErrors.expDate = 'Expiry is required.';
    } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(paymentDetails.expDate)) {
      tempErrors.expDate = 'Format must be MM/YY.';
    }

    if (!paymentDetails.cvv.trim()) {
      tempErrors.cvv = 'CVV is required.';
    } else if (paymentDetails.cvv.length !== 3 && paymentDetails.cvv.length !== 4) {
      tempErrors.cvv = 'CVV is invalid.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      addToast('Please correct errors in the checkout form.', 'error');
      return;
    }

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const order = placeOrder(shippingDetails, paymentDetails);
      setLoading(false);
      navigate(`/order-success?orderId=${order.id}`);
    }, 2000);
  };

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <Link to="/cart" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '30px', fontWeight: 600 }}>
        <ArrowLeft size={16} /> Return to Bag
      </Link>
      
      <h1 className="heading-serif" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-layout">
        {/* Left: Input Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Shipping Form */}
          <div className="checkout-form-box">
            <h3 className="checkout-section-title">
              <ShoppingBag size={20} className="color-primary" style={{ color: 'var(--primary)' }} /> Shipping Details
            </h3>
            
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={shippingDetails.fullName}
                onChange={handleShippingChange}
                className="form-control"
                style={{ borderColor: errors.fullName ? 'var(--error)' : '' }}
              />
              {errors.fullName && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.fullName}</p>}
            </div>

            <div className="checkout-grid-2">
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={shippingDetails.email}
                  onChange={handleShippingChange}
                  className="form-control"
                  style={{ borderColor: errors.email ? 'var(--error)' : '' }}
                />
                {errors.email && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.email}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={shippingDetails.phone}
                  onChange={handleShippingChange}
                  className="form-control"
                  style={{ borderColor: errors.phone ? 'var(--error)' : '' }}
                />
                {errors.phone && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.phone}</p>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address" className="form-label">Street Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={shippingDetails.address}
                onChange={handleShippingChange}
                className="form-control"
                placeholder="House, street name, apartment number"
                style={{ borderColor: errors.address ? 'var(--error)' : '' }}
              />
              {errors.address && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.address}</p>}
            </div>

            <div className="checkout-grid-2">
              <div className="form-group">
                <label htmlFor="city" className="form-label">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={shippingDetails.city}
                  onChange={handleShippingChange}
                  className="form-control"
                  style={{ borderColor: errors.city ? 'var(--error)' : '' }}
                />
                {errors.city && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.city}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="zipCode" className="form-label">Postal / Zip Code</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={shippingDetails.zipCode}
                  onChange={handleShippingChange}
                  className="form-control"
                  style={{ borderColor: errors.zipCode ? 'var(--error)' : '' }}
                />
                {errors.zipCode && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.zipCode}</p>}
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="checkout-form-box">
            <h3 className="checkout-section-title">
              <CreditCard size={20} style={{ color: 'var(--primary)' }} /> Payment Details
            </h3>

            <div className="form-group">
              <label htmlFor="cardName" className="form-label">Name on Card</label>
              <input
                type="text"
                id="cardName"
                name="cardName"
                value={paymentDetails.cardName}
                onChange={handlePaymentChange}
                className="form-control"
                style={{ borderColor: errors.cardName ? 'var(--error)' : '' }}
              />
              {errors.cardName && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.cardName}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="cardNumber" className="form-label">Credit Card Number</label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                placeholder="16-digit card number"
                value={paymentDetails.cardNumber}
                onChange={handlePaymentChange}
                className="form-control"
                style={{ borderColor: errors.cardNumber ? 'var(--error)' : '' }}
              />
              {errors.cardNumber && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.cardNumber}</p>}
            </div>

            <div className="checkout-grid-2">
              <div className="form-group">
                <label htmlFor="expDate" className="form-label">Expiration Date</label>
                <input
                  type="text"
                  id="expDate"
                  name="expDate"
                  placeholder="MM/YY"
                  value={paymentDetails.expDate}
                  onChange={handlePaymentChange}
                  className="form-control"
                  style={{ borderColor: errors.expDate ? 'var(--error)' : '' }}
                />
                {errors.expDate && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.expDate}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="cvv" className="form-label">CVV Code</label>
                <input
                  type="password"
                  id="cvv"
                  name="cvv"
                  placeholder="3 or 4 digits"
                  maxLength="4"
                  value={paymentDetails.cvv}
                  onChange={handlePaymentChange}
                  className="form-control"
                  style={{ borderColor: errors.cvv ? 'var(--error)' : '' }}
                />
                {errors.cvv && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.cvv}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Checkout Sidebar Summary */}
        <div>
          <div className="cart-summary-box">
            <h3 className="summary-title heading-serif">Items Review</h3>
            
            {/* List mini products */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px', maxHeight: '200px', overflowY: 'auto', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
              {cart.map((item) => (
                <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.product.name} (x{item.quantity})
                  </span>
                  <strong>${item.product.price * item.quantity}</strong>
                </div>
              ))}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>-${getDiscount().toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{getShippingCost() === 0 ? 'FREE' : `$${getShippingCost().toFixed(2)}`}</span>
            </div>

            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>${getTax().toFixed(2)}</span>
            </div>

            <div className="summary-row total">
              <span>Total Price</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>

            {/* Shield disclaimer */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', margin: '24px 0', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              <ShieldCheck size={28} style={{ color: 'var(--success)', flexShrink: 0 }} />
              <p>Your payment information is processed securely. We do not store credit card details or have access to your card information.</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', height: '50px' }}
            >
              {loading ? (
                <span className="flex-center gap-2">
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Placing Order...
                </span>
              ) : (
                `Pay $${getTotal().toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
