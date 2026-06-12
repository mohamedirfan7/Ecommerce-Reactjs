import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ArrowRight, X, Percent } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const {
    cart,
    getSubtotal,
    getDiscount,
    getShippingCost,
    getTax,
    getTotal,
    applyCoupon,
    removeCoupon,
    appliedCoupon,
    addToast
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      addToast('Your cart is empty!', 'error');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="container section-padding flex-center" style={{ minHeight: '60vh', flexDirection: 'column' }}>
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '50%', marginBottom: '20px', color: 'var(--text-muted)' }}>
          <ShoppingBag size={48} />
        </div>
        <h2 className="heading-serif" style={{ fontSize: '2rem', marginBottom: '12px' }}>Your Shopping Bag is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', textAlign: 'center', maxWidth: '400px' }}>
          Explore our premium catalog and find items that fit your curated lifestyle.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Start Shopping <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <h1 className="heading-serif" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Your Bag</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        You have <strong>{cart.reduce((tot, i) => tot + i.quantity, 0)}</strong> items in your cart.
      </p>

      <div className="cart-layout">
        {/* Left: Cart Items List */}
        <div className="cart-items-box">
          {cart.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}

          {/* Continue shopping link */}
          <div style={{ marginTop: '20px' }}>
            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 600 }}>
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Right: Order Summary and Coupon */}
        <div className="cart-summary-box">
          <h3 className="summary-title heading-serif">Order Summary</h3>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${getSubtotal().toFixed(2)}</span>
          </div>

          {appliedCoupon && (
            <div className="summary-row" style={{ color: 'var(--success)', fontWeight: 600 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Percent size={14} /> Coupon ({appliedCoupon.code})</span>
              <span>-${getDiscount().toFixed(2)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {getShippingCost() === 0 ? (
                <strong style={{ color: 'var(--success)' }}>FREE</strong>
              ) : (
                `$${getShippingCost().toFixed(2)}`
              )}
            </span>
          </div>

          <div className="summary-row">
            <span>Estimated Tax (10%)</span>
            <span>${getTax().toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>

          {/* Coupon Entry */}
          <div style={{ marginTop: '30px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
              Have a Promo Code?
            </h4>
            
            {appliedCoupon ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', backgroundColor: 'rgba(16, 185, 129, 0.08)', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--success)' }}>{appliedCoupon.code}</span>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{appliedCoupon.message}</p>
                </div>
                <button
                  onClick={removeCoupon}
                  style={{ color: 'var(--text-muted)' }}
                  title="Remove coupon"
                  aria-label="Remove coupon"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} className="coupon-box">
                <input
                  type="text"
                  placeholder="e.g. SAVE10, AURA20"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="form-control"
                  style={{ height: '42px', fontSize: '0.9rem' }}
                />
                <button type="submit" className="btn btn-secondary" style={{ padding: '0 16px', height: '42px' }}>
                  Apply
                </button>
              </form>
            )}
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>Try using code **SAVE10** or **AURA20** for a mock discount!</p>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={handleCheckout}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '30px', height: '50px' }}
          >
            Checkout Securely <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
