import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/shop?category=${category.id}`} className="category-card">
      {/* Category Image */}
      <img
        src={category.image}
        alt={category.name}
        className="category-card-bg"
      />
      
      {/* Gradient Overlay */}
      <div
        className="category-card-gradient"
        style={{ background: category.gradient || 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%)' }}
      ></div>

      {/* Content */}
      <div className="category-card-content">
        <h3 className="category-card-name">{category.name}</h3>
        <p className="category-card-desc">{category.description}</p>
        <span className="category-card-link">Explore Now</span>
      </div>
    </Link>
  );
};

export default CategoryCard;
