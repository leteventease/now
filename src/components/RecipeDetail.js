import React from 'react';
import './RecipeDetail.css';

function RecipeDetail({ recipe, isFavorite, onToggleFavorite, onBack }) {
  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={onBack}>
        <i className="fas fa-arrow-left"></i> Back to recipes
      </button>

      <div 
        className="detail-hero" 
        style={{ backgroundImage: `url(${recipe.image})` }}
      >
        <div className="hero-overlay">
          <h1 className="detail-title">{recipe.name}</h1>
          <div className="detail-meta">
            <span className="meta-item"><i className="fas fa-flag"></i> {recipe.cuisine}</span>
            <span className="meta-item"><i className="fas fa-star"></i> {recipe.rating}</span>
            <span className="meta-item"><i className="far fa-clock"></i> {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
            <span className="meta-item"><i className="fas fa-users"></i> {recipe.servings} servings</span>
            <span className="meta-item"><i className="fas fa-bolt"></i> {recipe.caloriesPerServing} kcal</span>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <div className="creative-grid">
          <div className="ingredients-section">
            <h2><i className="fas fa-seedling"></i> Ingredients</h2>
            <div className="ingredients-list">
              {recipe.ingredients?.map((ing, idx) => (
                <div key={idx} className="ingredient-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{ing}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="instructions-section">
            <h2><i className="fas fa-list-ol"></i> Instructions</h2>
            <div className="instructions-list">
              {recipe.instructions?.map((step, idx) => (
                <div key={idx} className="instruction-step">
                  <span className="step-number">{idx + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {recipe.tags && (
          <div className="tags-section">
            {recipe.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}

        <div className="detail-actions">
          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={onToggleFavorite}
          >
            <i className={`fa${isFavorite ? 's' : 'r'} fa-heart`}></i>
            {isFavorite ? 'Saved to Favorites' : 'Add to Favorites'}
          </button>
          <button className="share-btn">
            <i className="fas fa-share-alt"></i> Share
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;