import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User, History, Heart, LogOut, Save, MapPin, Phone } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const Profile = () => {
  const { user, wishlist, orders, updateProfile, logout, addToast } = useShop();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/profile');
    }
  }, [user, navigate]);

  // Tab controller: 'details' | 'orders' | 'wishlist'
  const activeTab = searchParams.get('tab') || 'details';

  const setActiveTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  // Editable details form state
  const [profileForm, setProfileForm] = useState({
    name: user ? user.name : '',
    phone: user ? user.phone : '',
    address: user ? user.address : ''
  });

  // Keep form in sync with user context
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name,
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  if (!user) return null;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) {
      addToast('Name cannot be empty.', 'error');
      return;
    }
    updateProfile(profileForm);
  };

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <h1 className="heading-serif" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>My Account</h1>

      <div className="profile-layout">
        {/* Sidebar Nav */}
        <aside className="profile-sidebar">
          <div className="profile-user-card">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</p>
          </div>

          <ul className="profile-menu">
            <li
              className={`profile-menu-item ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              <User size={18} /> Personal Details
            </li>
            <li
              className={`profile-menu-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <History size={18} /> Order History
            </li>
            <li
              className={`profile-menu-item ${activeTab === 'wishlist' ? 'active' : ''}`}
              onClick={() => setActiveTab('wishlist')}
            >
              <Heart size={18} /> My Wishlist
            </li>
            <li
              className="profile-menu-item"
              onClick={logout}
              style={{ color: 'var(--error)', marginTop: '20px', borderTop: '1px solid var(--border-color)', borderRadius: 0, paddingTop: '16px' }}
            >
              <LogOut size={18} /> Sign Out
            </li>
          </ul>
        </aside>

        {/* Content Box */}
        <div className="profile-content-box">
          {/* TAB 1: Account Details */}
          {activeTab === 'details' && (
            <div>
              <h2 className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                Account Settings
              </h2>
              <form onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label htmlFor="profName" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="profName"
                    name="name"
                    value={profileForm.name}
                    onChange={handleFormChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="profEmail" className="form-label">Email Address (Cannot change)</label>
                  <input
                    type="email"
                    id="profEmail"
                    value={user.email}
                    className="form-control"
                    disabled
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="profPhone" className="form-label">Phone Number</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="tel"
                      id="profPhone"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleFormChange}
                      placeholder="+1 (555) 000-0000"
                      className="form-control"
                      style={{ paddingLeft: '44px' }}
                    />
                    <Phone size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="profAddress" className="form-label">Default Shipping Address</label>
                  <div style={{ position: 'relative' }}>
                    <textarea
                      id="profAddress"
                      name="address"
                      rows="3"
                      value={profileForm.address}
                      onChange={handleFormChange}
                      placeholder="Street name, Apt #, City, Zip Code"
                      className="form-control"
                      style={{ paddingLeft: '44px' }}
                    ></textarea>
                    <MapPin size={18} style={{ position: 'absolute', left: '14px', top: '20px', color: 'var(--text-muted)' }} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', marginTop: '10px' }}>
                  Save Changes <Save size={16} />
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: Order History */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                Your Orders
              </h2>
              {orders.length > 0 ? (
                <div className="order-history-list">
                  {orders.map((order) => (
                    <div key={order.id} className="order-card">
                      <div className="order-card-header">
                        <div className="order-header-cell">
                          <span className="order-header-label">Order Placed</span>
                          <span className="order-header-value">{order.date}</span>
                        </div>
                        <div className="order-header-cell">
                          <span className="order-header-label">Total Amount</span>
                          <span className="order-header-value">${order.total.toFixed(2)}</span>
                        </div>
                        <div className="order-header-cell">
                          <span className="order-header-label">Status</span>
                          <span className="order-header-value" style={{ color: order.status === 'Processing' ? 'var(--warning)' : 'var(--success)' }}>
                            {order.status}
                          </span>
                        </div>
                        <div className="order-header-cell" style={{ marginLeft: 'auto' }}>
                          <span className="order-header-label">Order #</span>
                          <span className="order-header-value">{order.id}</span>
                        </div>
                      </div>
                      <div className="order-card-body">
                        <div className="order-items-grid">
                          {order.items.map((item) => (
                            <div key={item.product.id} className="order-item-row">
                              <img src={item.product.image} alt={item.product.name} className="order-item-img" />
                              <div style={{ flexGrow: 1 }}>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{item.product.name}</h4>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quantity: {item.quantity}</span>
                              </div>
                              <span style={{ fontWeight: 700 }}>${item.product.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>You haven't placed any orders yet.</p>
                  <button onClick={() => navigate('/shop')} className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
                    Shop Bestsellers
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Wishlist */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                Your Wishlist
              </h2>
              {wishlist.length > 0 ? (
                <div className="products-grid">
                  {wishlist.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Your wishlist is empty.</p>
                  <button onClick={() => navigate('/shop')} className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
                    Browse Catalog
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
