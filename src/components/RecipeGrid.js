import React from 'react';
import RecipeCard from './RecipeCard';
import './RecipeGrid.css';

function RecipeGrid({ recipes, favorites, onToggleFavorite, onRecipeClick }) {
  if (recipes.length === 0) {
    return (
      <div className="no-results">
        <i className="fas fa-search"></i>
        <h3>No recipes found</h3>
        <p>Try adjusting your filters or search term</p>
      </div>
    );
  }

  return (
    <main className="recipe-grid">
      {recipes.map(recipe => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={favorites.includes(recipe.id)}
          onToggleFavorite={() => onToggleFavorite(recipe.id)}
          onClick={() => onRecipeClick(recipe)}
        />
      ))}
    </main>
  );
}

export default RecipeGrid;