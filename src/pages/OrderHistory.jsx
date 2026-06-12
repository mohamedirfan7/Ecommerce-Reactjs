import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const OrderHistory = () => {
  const { user, orders } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/orders');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <Link to="/profile" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '30px', fontWeight: 600 }}>
        <ArrowLeft size={16} /> Back to Profile
      </Link>

      <h1 className="heading-serif" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Order History</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>Track shipment details, invoices, and past checkouts.</p>

      {orders.length > 0 ? (
        <div className="order-history-list" style={{ maxWidth: '900px' }}>
          {orders.map((order) => (
            <div key={order.id} className="order-card" style={{ backgroundColor: 'var(--bg-card)' }}>
              <div className="order-card-header">
                <div className="order-header-cell">
                  <span className="order-header-label">Order Number</span>
                  <span className="order-header-value">{order.id}</span>
                </div>
                <div className="order-header-cell">
                  <span className="order-header-label">Date Placed</span>
                  <span className="order-header-value">{order.date}</span>
                </div>
                <div className="order-header-cell">
                  <span className="order-header-label">Total Amount</span>
                  <span className="order-header-value" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                <div className="order-header-cell">
                  <span className="order-header-label">Status</span>
                  <span className="order-header-value" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: order.status === 'Processing' ? 'var(--warning)' : 'var(--success)' }}>
                    <Clock size={14} /> {order.status}
                  </span>
                </div>
              </div>
              <div className="order-card-body">
                {/* List items */}
                <div className="order-items-grid">
                  {order.items.map((item) => (
                    <div key={item.product.id} className="order-item-row" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                      <img src={item.product.image} alt={item.product.name} className="order-item-img" />
                      <div style={{ flexGrow: 1 }}>
                        <Link to={`/product/${item.product.id}`} style={{ fontWeight: 600, fontSize: '0.95rem' }} className="hover-primary">
                          {item.product.name}
                        </Link>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          Unit Price: ${item.product.price} | Qty: {item.quantity}
                        </p>
                      </div>
                      <span style={{ fontWeight: 700 }}>${item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Shipping info */}
                <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>Shipping Address:</strong>
                    <p style={{ marginTop: '4px' }}>{order.shippingDetails.fullName}</p>
                    <p>{order.shippingDetails.address}</p>
                    <p>{order.shippingDetails.city}, {order.shippingDetails.zipCode}</p>
                  </div>
                  <div>
                    <strong>Payment Method:</strong>
                    <p style={{ marginTop: '4px' }}>Visa / Mastercard ({order.paymentDetails.cardNumber})</p>
                    <p>Cardholder: {order.paymentDetails.cardName}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-center" style={{ flexDirection: 'column', minHeight: '40vh' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: '50%', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <ShoppingBag size={36} />
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn btn-primary">
            Browse Store
          </Link>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
