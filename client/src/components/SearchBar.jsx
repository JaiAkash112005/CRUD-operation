import React from 'react';

const SearchBar = ({ onSearch, searchTerm }) => {
  const handleChange = (e) => {
    onSearch(e.target.value);
  };

  const clearSearch = () => {
    onSearch('');
  };

  return (
    <div className="search-container">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search by name, city, or age..."
        value={searchTerm}
        onChange={handleChange}
      />
      {searchTerm && (
        <button
          className="clear-search"
          onClick={clearSearch}
          style={{
            position: 'absolute',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6b7280',
            fontSize: '1.2rem'
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;