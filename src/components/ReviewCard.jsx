import React, { useState } from 'react';
import { Star, ThumbsUp } from 'lucide-react';

const ReviewCard = ({ review }) => {
  const [helpfulCount, setHelpfulCount] = useState(() => Math.floor(Math.random() * 10));
  const [hasLiked, setHasLiked] = useState(false);

  const handleLike = () => {
    if (hasLiked) {
      setHelpfulCount((prev) => prev - 1);
    } else {
      setHelpfulCount((prev) => prev + 1);
    }
    setHasLiked(!hasLiked);
  };

  // Helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= review.rating ? 'currentColor' : 'none'}
          className={i <= review.rating ? 'star-filled' : 'star-empty'}
        />
      );
    }
    return stars;
  };

  return (
    <div className="review-card">
      <div className="review-meta">
        <div>
          <h4 className="review-user">{review.user}</h4>
          <div className="stars" style={{ color: 'var(--warning)', marginTop: '4px' }}>
            {renderStars(review.rating)}
          </div>
        </div>
        <span className="review-date">{review.date}</span>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: '12px 0 16px' }}>
        {review.comment}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={handleLike}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            color: hasLiked ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'color var(--transition-fast)'
          }}
          aria-label="Mark review as helpful"
        >
          <ThumbsUp size={14} /> Helpful ({helpfulCount})
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
