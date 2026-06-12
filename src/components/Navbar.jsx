import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User, Sun, Moon, Menu, X, Search, LogOut, History } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { cart, wishlist, user, logout } = useShop();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar-header glass">
      <div className="container navbar-container">
        {/* Mobile Menu Icon */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          AURA
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={`navbar-nav ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <NavLink
            to="/"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </NavLink>
          
          {/* Mobile Search Bar */}
          {mobileMenuOpen && (
            <form onSubmit={handleSearchSubmit} className="mobile-search-form" style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ padding: '8px 12px' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px' }}><Search size={18} /></button>
            </form>
          )}
        </nav>

        {/* Actions Bar */}
        <div className="navbar-actions">
          {/* Search bar inside header (desktop) */}
          <form onSubmit={handleSearchSubmit} className="navbar-search-desktop" style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '180px',
                height: '38px',
                paddingRight: '36px',
                borderRadius: '12px',
                fontSize: '0.85rem'
              }}
            />
            <button
              type="submit"
              style={{ position: 'absolute', right: '10px', color: 'var(--text-muted)' }}
              aria-label="Submit search"
            >
              <Search size={16} />
            </button>
          </form>

          {/* Theme Toggle */}
          <button
            className="navbar-action-btn"
            onClick={toggleTheme}
            title={`Toggle Theme (Current: ${theme})`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Wishlist */}
          <Link to={user ? "/profile?tab=wishlist" : "/login"} className="navbar-action-btn" title="Wishlist" aria-label="View Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="badge-count">{wishlist.length}</span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="navbar-action-btn" title="Shopping Cart" aria-label="View Cart">
            <ShoppingBag size={20} />
            {totalCartItems > 0 && (
              <span className="badge-count">{totalCartItems}</span>
            )}
          </Link>

          {/* Profile User Dropdown */}
          <div className="profile-dropdown-container">
            {user ? (
              <>
                <button className="navbar-action-btn" aria-label="User profile options">
                  <User size={20} />
                </button>
                <div className="profile-dropdown">
                  <div style={{ padding: '10px 20px', fontWeight: 600, fontSize: '0.9rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                    {user.name}
                  </div>
                  <Link to="/profile" className="dropdown-item">
                    <User size={16} /> My Profile
                  </Link>
                  <Link to="/profile?tab=orders" className="dropdown-item">
                    <History size={16} /> Order History
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button onClick={logout} className="dropdown-item" style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </>
            ) : (
              <Link to="/login" className="navbar-action-btn" title="Sign In" aria-label="Log in">
                <User size={20} />
              </Link>
            )}
          </div>
        </div>
      </div>
      
      {/* Hide desktop search under media queries */}
      <style>{`
        @media (max-width: 768px) {
          .navbar-search-desktop {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
