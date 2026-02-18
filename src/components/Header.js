import React from 'react';
import './Header.css';

function Header({ favoritesCount, onSearch, searchValue, onFavoritesClick, showFavoritesOnly }) {
  return (
    <header className="header">
      <div className="logo-area">
        <span className="logo-icon">🍳</span>
        <span className="logo-text">flavor<span className="accent">board</span></span>
      </div>
      
      <div className="search-wrapper">
        <input
          type="text"
          className="search-bar"
          placeholder="Search recipes or ingredients..."
          value={searchValue}
          onChange={(e) => onSearch(e.target.value)}
        />
        <i className="fas fa-search search-icon"></i>
      </div>

      <div 
        className={`profile-icon ${showFavoritesOnly ? 'active' : ''}`} 
        onClick={onFavoritesClick}
        title={showFavoritesOnly ? 'Show all recipes' : 'Show favorites only'}
      >
        <i className={`${showFavoritesOnly ? 'fas' : 'far'} fa-heart`}></i>
        {favoritesCount > 0 && (
          <span className="fav-badge">
            {favoritesCount}
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;