import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Send } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Footer = () => {
  const { addToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      addToast(`Thank you for subscribing, ${email}!`, 'success');
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col">
            <Link to="/" className="navbar-brand" style={{ display: 'inline-block', marginBottom: '10px' }}>
              AURA
            </Link>
            <p className="footer-desc">
              Experience the future of premium shopping. Hand-curated collections designed to elevate your lifestyle.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" className="footer-social-link" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" className="footer-social-link" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className="footer-social-link" aria-label="Linkedin"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop Collection</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="footer-col">
            <h3 className="footer-col-title">Categories</h3>
            <ul className="footer-links">
              <li><Link to="/shop?category=electronics">Electronics</Link></li>
              <li><Link to="/shop?category=accessories">Accessories</Link></li>
              <li><Link to="/shop?category=apparel">Apparel</Link></li>
              <li><Link to="/shop?category=home-decor">Home Decor</Link></li>
            </ul>
          </div>

          {/* Contact Details & Newsletter */}
          <div className="footer-col">
            <h3 className="footer-col-title">Newsletter</h3>
            <p className="footer-desc" style={{ fontSize: '0.85rem' }}>
              Subscribe to get updates on new products and member exclusive discounts.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  height: '42px',
                  borderRadius: '10px',
                  fontSize: '0.85rem'
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '42px', height: '42px', padding: 0 }}
                aria-label="Subscribe"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AURA Inc. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={{ transition: 'color var(--transition-fast)' }}>Privacy Policy</a>
            <a href="#" style={{ transition: 'color var(--transition-fast)' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
