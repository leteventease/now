import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Filters from './components/Filters';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    cuisine: 'all',
    difficulty: 'all',
    mealType: 'all',
    search: ''
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isFilterSticky, setIsFilterSticky] = useState(false);
  const filterRef = useRef(null);

  // Fetch recipes from API
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://dummyjson.com/recipes');
        setRecipes(response.data.recipes);
        setFilteredRecipes(response.data.recipes);
        setLoading(false);
      } catch (err) {
        setError('Failed to load recipes. Please try again later.');
        setLoading(false);
        console.error('API Error:', err);
      }
    };
    fetchRecipes();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavs = localStorage.getItem('favorites');
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Apply filters
  useEffect(() => {
    let result = [...recipes];

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.ingredients?.some(ing => ing.toLowerCase().includes(searchTerm))
      );
    }

    // Cuisine filter
    if (filters.cuisine !== 'all') {
      result = result.filter(recipe => recipe.cuisine === filters.cuisine);
    }

    // Difficulty filter
    if (filters.difficulty !== 'all') {
      result = result.filter(recipe => recipe.difficulty === filters.difficulty);
    }

    // Meal type filter
    if (filters.mealType !== 'all') {
      result = result.filter(recipe => 
        recipe.mealType && recipe.mealType.includes(filters.mealType)
      );
    }

    // Favorites only filter
    if (showFavoritesOnly) {
      result = result.filter(recipe => favorites.includes(recipe.id));
    }

    setFilteredRecipes(result);
  }, [filters, recipes, favorites, showFavoritesOnly]);

  // Handle scroll for sticky filter
  useEffect(() => {
    const handleScroll = () => {
      if (filterRef.current) {
        const filterTop = filterRef.current.offsetTop;
        setIsFilterSticky(window.scrollY > filterTop - 80);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId];
      
      // Save to localStorage immediately
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const clearFilters = () => {
    setFilters({
      cuisine: 'all',
      difficulty: 'all',
      mealType: 'all',
      search: ''
    });
    setShowFavoritesOnly(false);
  };

  const toggleFavoritesOnly = () => {
    setShowFavoritesOnly(prev => !prev);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading delicious recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <i className="fas fa-exclamation-circle"></i>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={`app ${selectedRecipe ? 'recipe-detail-open' : ''}`}>
      <Header 
        favoritesCount={favorites.length}
        onSearch={(term) => handleFilterChange('search', term)}
        searchValue={filters.search}
        onFavoritesClick={toggleFavoritesOnly}
        showFavoritesOnly={showFavoritesOnly}
      />
      
      {/* Filters - only show on home page, not in detail view */}
      {!selectedRecipe && (
        <div 
          ref={filterRef}
          className={`filters-section ${isFilterSticky ? 'sticky' : ''}`}
        >
          <Filters 
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
          />
        </div>
      )}

      <div className="main-content">
        {selectedRecipe ? (
          <RecipeDetail 
            recipe={selectedRecipe}
            isFavorite={favorites.includes(selectedRecipe.id)}
            onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
            onBack={() => setSelectedRecipe(null)}
          />
        ) : (
          <>
            <div className="results-info">
              <p>{filteredRecipes.length} recipes found</p>
              {showFavoritesOnly && (
                <span className="favorites-badge">
                  <i className="fas fa-heart"></i> Showing favorites only
                </span>
              )}
            </div>
            <RecipeGrid 
              recipes={filteredRecipes}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onRecipeClick={setSelectedRecipe}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;