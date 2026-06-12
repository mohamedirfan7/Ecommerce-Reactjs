import React from 'react';
import { categories } from '../utils/sampleData';

const FilterSidebar = ({
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  onlyInStock,
  setOnlyInStock,
  clearFilters
}) => {
  return (
    <aside className="filter-sidebar">
      {/* Category Section */}
      <div className="filter-section">
        <h3 className="filter-title">Categories</h3>
        <ul className="filter-list">
          <li
            className={`filter-item ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory('')}
            style={{ fontWeight: !selectedCategory ? '700' : 'normal', color: !selectedCategory ? 'var(--primary)' : '' }}
          >
            All Categories
          </li>
          {categories.map((cat) => (
            <li
              key={cat.id}
              className={`filter-item ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
              style={{ fontWeight: selectedCategory === cat.id ? '700' : 'normal', color: selectedCategory === cat.id ? 'var(--primary)' : '' }}
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range Section */}
      <div className="filter-section">
        <h3 className="filter-title">Price Range ($)</h3>
        <div className="price-range-inputs">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="form-control price-input"
          />
          <span style={{ color: 'var(--text-muted)' }}>-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="form-control price-input"
          />
        </div>
      </div>

      {/* Rating Filter Section */}
      <div className="filter-section">
        <h3 className="filter-title">Customer Rating</h3>
        <ul className="filter-list">
          {[4, 3, 2].map((stars) => (
            <li
              key={stars}
              className="filter-item"
              onClick={() => setMinRating(stars)}
              style={{ fontWeight: minRating === stars ? '700' : 'normal', color: minRating === stars ? 'var(--primary)' : '' }}
            >
              {stars}★ & above
            </li>
          ))}
          <li
            className="filter-item"
            onClick={() => setMinRating(0)}
            style={{ fontWeight: minRating === 0 ? '700' : 'normal', color: minRating === 0 ? 'var(--primary)' : '' }}
          >
            All Ratings
          </li>
        </ul>
      </div>

      {/* Availability Section */}
      <div className="filter-section">
        <h3 className="filter-title">Availability</h3>
        <label className="form-check">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="form-check-input"
          />
          <span className="filter-item" style={{ cursor: 'pointer' }}>In Stock Only</span>
        </label>
      </div>

      {/* Reset Button */}
      <button
        onClick={clearFilters}
        className="btn btn-secondary"
        style={{ width: '100%', padding: '10px 0', fontSize: '0.9rem' }}
      >
        Clear All Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
