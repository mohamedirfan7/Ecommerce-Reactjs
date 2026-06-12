import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Plus, Minus, ArrowLeft, Send } from 'lucide-react';
import { products } from '../utils/sampleData';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import ReviewCard from '../components/ReviewCard';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist, recentlyViewed, addToRecentlyViewed, addToast } = useShop();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'reviews'
  const [localReviews, setLocalReviews] = useState([]);

  // Mock Review Form states
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewerRating] = useState(5);
  const [reviewComment, setReviewerComment] = useState('');

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setActiveImage(foundProduct.image);
      setQuantity(1);
      setLocalReviews(foundProduct.reviews || []);
      addToRecentlyViewed(foundProduct);
    } else {
      setProduct(null);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="container section-padding flex-center" style={{ minHeight: '60vh', flexDirection: 'column' }}>
        <h2 className="heading-serif" style={{ fontSize: '2rem', marginBottom: '16px' }}>Product Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>The item you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>
    );
  }

  const isFavorite = isInWishlist(product.id);

  // Filter Related Products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Filter Recently Viewed (excluding current product)
  const otherRecentlyViewed = recentlyViewed
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleQtyChange = (val) => {
    if (val <= 0) return;
    if (val > product.stock) {
      addToast(`Only ${product.stock} items in stock.`, 'error');
      return;
    }
    setQuantity(val);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      addToast('Please fill out all review fields.', 'error');
      return;
    }
    const newReview = {
      id: 'r-local-' + Date.now(),
      user: reviewerName.trim(),
      rating: parseInt(reviewRating),
      comment: reviewComment.trim(),
      date: new Date().toISOString().split('T')[0]
    };
    setLocalReviews((prev) => [newReview, ...prev]);
    addToast('Review submitted successfully!', 'success');
    setReviewerName('');
    setReviewerComment('');
    setReviewerRating(5);
  };

  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          fill={i <= floor ? 'currentColor' : 'none'}
          className={i <= floor ? 'star-filled' : 'star-empty'}
        />
      );
    }
    return stars;
  };

  return (
    <div className="container section-padding">
      {/* Back to store navigation */}
      <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '30px', fontWeight: 600 }}>
        <ArrowLeft size={16} /> Back to Store
      </Link>

      <div className="detail-layout">
        {/* Left: Gallery */}
        <div className="detail-gallery">
          <div className="gallery-main flex-center">
            <img src={activeImage} alt={product.name} />
          </div>
          {product.gallery && product.gallery.length > 1 && (
            <div className="gallery-thumbs">
              {product.gallery.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`gallery-thumb ${activeImage === imgUrl ? 'active' : ''}`}
                  aria-label={`View gallery image ${index + 1}`}
                >
                  <img src={imgUrl} alt={`${product.name} thumb ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details Info */}
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title heading-serif">{product.name}</h1>

          {/* Rating */}
          <div className="detail-meta">
            <div className="stars" style={{ color: 'var(--warning)', display: 'flex', gap: '4px' }}>
              {renderStars(product.rating)}
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{product.rating} / 5.0</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>({localReviews.length} reviews)</span>
          </div>

          {/* Price */}
          <div className="detail-price-box">
            <span className="detail-price">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="detail-old-price">${product.originalPrice}</span>
            )}
            {product.discountBadge && (
              <span className="badge badge-discount" style={{ marginLeft: '12px' }}>{product.discountBadge}</span>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          {/* Inventory status */}
          <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Status:</span>
            {product.stock > 0 ? (
              <span className="badge badge-stock">In Stock ({product.stock} left)</span>
            ) : (
              <span className="badge badge-out-of-stock">Out of Stock</span>
            )}
          </div>

          {/* Action Boxes */}
          {product.stock > 0 && (
            <div className="detail-actions-box">
              <div className="qty-selector">
                <button
                  onClick={() => handleQtyChange(quantity - 1)}
                  className="qty-btn"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-input flex-center">{quantity}</span>
                <button
                  onClick={() => handleQtyChange(quantity + 1)}
                  className="qty-btn"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="btn btn-primary"
                style={{ height: '48px', padding: '0 32px' }}
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`btn btn-icon ${isFavorite ? 'active' : ''}`}
                style={{ height: '48px', width: '48px' }}
                aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          )}

          {/* Features Checklist */}
          {product.features && (
            <div style={{ marginTop: '20px' }}>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '14px', textTransform: 'uppercase' }}>Key Features</h4>
              <ul className="detail-features">
                {product.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Tabs Section: Description vs Reviews */}
      <div className="tabs-container">
        <div className="tabs-headers">
          <button
            onClick={() => setActiveTab('description')}
            className={`tab-header ${activeTab === 'description' ? 'active' : ''}`}
          >
            Product Details
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
          >
            Reviews ({localReviews.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="tabs-content" style={{ minHeight: '200px' }}>
          {activeTab === 'description' ? (
            <div style={{ color: 'var(--text-secondary)', maxWidth: '800px', lineHeight: '1.8' }}>
              <p style={{ marginBottom: '16px' }}>{product.description}</p>
              <p>All of our products are designed in-house using sustainably sourced materials. We partner with ethical workshops across the globe to bring you items that are as durable as they are beautiful. Each package is shipped in recycled cardboard wrapping to minimize environmental footprint.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: localReviews.length > 0 ? '1fr' : '1fr', gap: '40px' }}>
              {/* Reviews Listing */}
              <div className="reviews-list">
                {localReviews.length > 0 ? (
                  localReviews.map((rev) => (
                    <ReviewCard key={rev.id} review={rev} />
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No customer reviews yet. Be the first to review this product!</p>
                )}
              </div>

              {/* Add Review Form */}
              <div className="checkout-form-box" style={{ maxWidth: '600px', marginTop: '20px' }}>
                <h3 className="checkout-section-title" style={{ fontSize: '1.15rem' }}>Write a Customer Review</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div className="form-group">
                    <label htmlFor="revName" className="form-label">Your Name</label>
                    <input
                      type="text"
                      id="revName"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="revRating" className="form-label">Review Rating</label>
                    <select
                      id="revRating"
                      value={reviewRating}
                      onChange={(e) => setReviewerRating(e.target.value)}
                      className="form-control"
                      style={{ height: '48px' }}
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Good)</option>
                      <option value="3">3 Stars (Average)</option>
                      <option value="2">2 Stars (Poor)</option>
                      <option value="1">1 Star (Very Poor)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="revComment" className="form-label">Comments</label>
                    <textarea
                      id="revComment"
                      rows="4"
                      value={reviewComment}
                      onChange={(e) => setReviewerComment(e.target.value)}
                      placeholder="Share your thoughts about this product's sound, durability, sizing, or styling..."
                      className="form-control"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                    Submit Review <Send size={16} />
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '80px', borderTop: '1px solid var(--border-color)', paddingTop: '60px' }}>
          <h2 className="section-title heading-serif" style={{ fontSize: '1.75rem', marginBottom: '10px' }}>Related Products</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Other popular items in {product.category}.</p>
          <div className="products-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Recently Viewed Grid */}
      {otherRecentlyViewed.length > 0 && (
        <div style={{ marginTop: '80px', borderTop: '1px solid var(--border-color)', paddingTop: '60px' }}>
          <h2 className="section-title heading-serif" style={{ fontSize: '1.75rem', marginBottom: '10px' }}>Recently Viewed</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Your browsing history.</p>
          <div className="products-grid">
            {otherRecentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
