import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { products } from '../utils/sampleData';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import SearchBar from '../components/SearchBar';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Extract initial filters from search parameters
  const categoryParam = searchParams.get('category') || '';
  const searchQueryParam = searchParams.get('search') || '';

  // Local state for filters
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchQueryParam);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state when URL params change (e.g. clicking category in footer or navbar search)
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setOnlyInStock(false);
    setSortBy('featured');
    setSearchParams({}); // Clear query parameters
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams(searchQuery ? { search: searchQuery } : {});
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setSearchParams(selectedCategory ? { category: selectedCategory } : {});
  };

  // Filter and Sort Logic using useMemo
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Price Range
    if (minPrice) {
      result = result.filter((p) => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      result = result.filter((p) => p.price <= parseFloat(maxPrice));
    }

    // Filter by Rating
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Filter by Stock Status
    if (onlyInStock) {
      result = result.filter((p) => p.stock > 0);
    }

    // Sort Results
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, minPrice, maxPrice, minRating, onlyInStock, sortBy]);

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h1 className="heading-serif" style={{ fontSize: '2.5rem' }}>Store Collection</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore our range of premium products built with detail and excellence.</p>
      </div>

      {/* Search Bar on Listing Page */}
      <div style={{ maxWidth: '600px', marginTop: '24px' }}>
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={handleSearchClear}
          onSubmit={handleSearchSubmit}
          placeholder="Search items by name, features, or details..."
        />
      </div>

      <div className="listing-layout">
        {/* Desktop Filter Sidebar */}
        <FilterSidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          onlyInStock={onlyInStock}
          setOnlyInStock={setOnlyInStock}
          clearFilters={clearFilters}
        />

        {/* Mobile Filter Sidebar Drawer */}
        {showMobileFilters && (
          <div className="mobile-filter-drawer" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex'
          }}>
            <div style={{
              width: '280px',
              backgroundColor: 'var(--bg-card)',
              height: '100%',
              padding: '24px',
              overflowY: 'auto',
              position: 'relative'
            }}>
              <button
                onClick={() => setShowMobileFilters(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  fontWeight: 700,
                  fontSize: '1.2rem'
                }}
              >
                ✕
              </button>
              <div style={{ marginTop: '20px' }}>
                <FilterSidebar
                  selectedCategory={selectedCategory}
                  setSelectedCategory={(cat) => { setSelectedCategory(cat); setShowMobileFilters(false); }}
                  minPrice={minPrice}
                  setMinPrice={setMinPrice}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  onlyInStock={onlyInStock}
                  setOnlyInStock={setOnlyInStock}
                  clearFilters={() => { clearFilters(); setShowMobileFilters(false); }}
                />
              </div>
            </div>
            <div style={{ flexGrow: 1 }} onClick={() => setShowMobileFilters(false)}></div>
          </div>
        )}

        {/* Content Section */}
        <div className="listing-content">
          <div className="listing-toolbar">
            <span className="listing-products-count">
              Showing <strong>{filteredProducts.length}</strong> products
            </span>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {/* Mobile filter toggle */}
              <button
                className="btn btn-secondary mobile-filter-btn"
                onClick={() => setShowMobileFilters(true)}
                style={{ display: 'none', gap: '6px', padding: '8px 14px' }}
              >
                <SlidersHorizontal size={16} /> Filters
              </button>

              <div className="listing-sort">
                <label htmlFor="sortSelect" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort By</label>
                <select
                  id="sortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>No Products Found</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Try adjusting your keywords, price limits, or clearing filters.</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Styles for showing mobile filter button */}
      <style>{`
        @media (max-width: 1024px) {
          .mobile-filter-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductListing;
