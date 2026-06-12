import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ value, onChange, onClear, onSubmit, placeholder = 'Search products...' }) => {
  return (
    <form onSubmit={onSubmit} className="search-bar-form" style={{ width: '100%', position: 'relative' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="form-control"
          style={{ paddingLeft: '44px', paddingRight: value ? '40px' : '16px', height: '48px', borderRadius: '14px' }}
        />
        <span style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }}>
          <Search size={18} />
        </span>
        {value && (
          <button
            type="button"
            onClick={onClear}
            style={{ position: 'absolute', right: '16px', color: 'var(--text-muted)' }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;
