import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ShieldAlert, KeyRound } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Login = () => {
  const { user, login, addToast } = useShop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Redirect to redirectParam if logged in, otherwise default to profile
  const redirect = searchParams.get('redirect') || '/profile';

  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    const success = login(email.trim(), password, rememberMe);
    if (success) {
      navigate(redirect);
    } else {
      setError('Invalid email address or password.');
    }
  };

  return (
    <div className="container section-padding flex-center" style={{ minHeight: '80vh' }}>
      <div className="checkout-form-box" style={{ width: '100%', maxWidth: '440px', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            color: 'var(--primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px'
          }}>
            <KeyRound size={24} />
          </div>
          <h2 className="heading-serif" style={{ fontSize: '1.75rem' }}>Sign In</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>Access your orders, wishlist, and profile.</p>
        </div>

        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '10px',
            color: 'var(--error)',
            fontSize: '0.85rem',
            marginBottom: '20px'
          }}>
            <ShieldAlert size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email input */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="alex@aura.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              required
            />
          </div>

          {/* Password input */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label htmlFor="password" className="form-label" style={{ marginBottom: 0 }}>Password</label>
              <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>Forgot Password?</a>
            </div>
            <div className="input-password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="form-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
            <label className="form-check">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="form-check-input"
              />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Remember Me</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '48px', marginTop: '16px' }}>
            Sign In Securely
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Create Account
          </Link>
        </div>
        
        <div style={{ marginTop: '20px', padding: '12px', borderRadius: '10px', backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <strong>Demo credentials:</strong><br />
          Email: **alex@aura.com**<br />
          Password: **password123**
        </div>
      </div>
    </div>
  );
};

export default Login;
