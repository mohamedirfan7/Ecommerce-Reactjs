import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ShoppingBag, ArrowRight } from 'lucide-react';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || 'ORD-' + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="container section-padding flex-center" style={{ minHeight: '80vh' }}>
      <div className="success-card">
        {/* Animated Checkmark */}
        <div className="success-icon-box">
          <Check size={40} />
        </div>

        <h1 className="heading-serif" style={{ fontSize: '2.25rem', marginBottom: '12px' }}>Order Placed Successfully!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '24px' }}>
          Thank you for choosing Aura. Your order has been registered and is currently being processed.
        </p>

        {/* Invoice details */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '32px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Receipt Number
          </span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
            {orderId}
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            A confirmation invoice has been sent to your registered email address with shipment tracking details.
          </p>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to="/profile?tab=orders" className="btn btn-secondary" style={{ padding: '12px 24px' }}>
            Track Order
          </Link>
          <Link to="/shop" className="btn btn-primary" style={{ padding: '12px 24px' }}>
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
