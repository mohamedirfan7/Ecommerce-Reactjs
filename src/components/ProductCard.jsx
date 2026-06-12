import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const isFavorite = isInWishlist(product.id);

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= floor ? 'currentColor' : 'none'}
          className={i <= floor ? 'star-filled' : 'star-empty'}
        />
      );
    }
    return stars;
  };

  return (
    <article className="product-card">
      <div className="product-card-media">
        {/* Discount Badge */}
        {product.discountBadge && (
          <span className="badge badge-discount product-card-badge">
            {product.discountBadge}
          </span>
        )}

        {/* Wishlist Toggle Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className={`product-card-wishlist ${isFavorite ? 'active' : ''}`}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Product Image Link */}
        <Link to={`/product/${product.id}`} style={{ display: 'block', height: '100%' }}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-card-img"
          />
        </Link>
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card-title">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="product-card-rating">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="rating-value">{product.rating}</span>
          <span className="rating-count">({product.reviewsCount})</span>
        </div>

        {/* Price & Action */}
        <div className="product-card-footer">
          <div className="product-card-prices">
            <span className="product-card-price">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="product-card-old-price">${product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className="btn btn-primary"
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              height: '40px',
              width: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title={product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            aria-label={product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
