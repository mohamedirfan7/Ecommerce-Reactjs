import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';
import { products, categories } from '../utils/sampleData';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import ReviewCard from '../components/ReviewCard';
import { useShop } from '../context/ShopContext';

const Home = () => {
  const { addToast } = useShop();

  // Get first 4 products for Featured Section
  const featuredProducts = products.slice(0, 4);
  // Get products with ratings >= 4.8 for Best Sellers
  const bestSellers = products.filter((p) => p.rating >= 4.8).slice(0, 4);

  // Hardcoded homepage customer reviews
  const homeReviews = [
    { id: 'hr1', user: 'Marcus Vance', rating: 5, comment: 'Exceptional service and extremely fast delivery! The products are packaged beautifully.', date: '2026-06-01' },
    { id: 'hr2', user: 'Sophia Miller', rating: 5, comment: 'Aura is my absolute go-to for minimalist tech accessories. Excellent build quality!', date: '2026-05-12' },
    { id: 'hr3', user: 'Chloe Thorne', rating: 4, comment: 'Customer support answered my sizing questions in minutes. Truly premium shopping.', date: '2026-05-15' }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailInput = e.target.elements.homeEmail.value;
    if (emailInput.trim()) {
      addToast(`Subscribed successfully with ${emailInput}! Check your inbox for 10% off.`, 'success');
      e.target.reset();
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-tagline">New Summer Collection</span>
            <h1 className="hero-title heading-serif">Discover the Aura of Premium Living</h1>
            <p className="hero-desc">
              Explore our hand-curated selections of high-fidelity gadgets, organic apparel, and minimalist accessories designed for the modern lifestyle.
            </p>
            <div className="hero-cta">
              <Link to="/shop" className="btn btn-primary">
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-media">
            <div className="hero-circle"></div>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
              alt="Featured Headphones"
              className="hero-product-img"
            />
          </div>
        </div>
      </section>

      {/* Brand Perks / Features */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <Truck size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Free Delivery</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>On all orders over $200</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <RefreshCw size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>30 Days Returns</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hassle-free dynamic returns</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Secure Payments</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Fully encrypted checkout</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <Award size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Premium Quality</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Handcrafted design guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding container">
        <h2 className="section-title heading-serif">Shop by Category</h2>
        <p className="section-subtitle">Browse through our specialized product lines crafted for elegance and functionality.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div>
              <h2 className="section-title heading-serif" style={{ marginBottom: 0 }}>Featured Collections</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Hand-curated standout pieces for this season.</p>
            </div>
            <Link to="/shop" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
              View All Products
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section-padding container">
        <h2 className="section-title heading-serif">Best Selling Products</h2>
        <p className="section-subtitle">Top-rated items loved by customers worldwide.</p>
        <div className="products-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title heading-serif text-center" style={{ textAlign: 'center' }}>What Our Customers Say</h2>
          <p className="section-subtitle" style={{ textAlign: 'center', margin: '12px auto 40px' }}>Read verified purchase reviews from our loving community.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {homeReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup Banner */}
      <section className="container">
        <div className="newsletter-section">
          <div style={{ position: 'relative', zIndex: 5 }}>
            <h2 className="newsletter-title heading-serif">Unlock 10% Off Your First Order</h2>
            <p className="newsletter-desc">
              Join the Aura members club to receive early access to product launches, seasonal collections, and custom styled deals.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                id="homeEmail"
                name="homeEmail"
                className="newsletter-input"
                placeholder="Enter your email address..."
                required
              />
              <button type="submit" className="btn newsletter-btn">
                Join Aura Club
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
