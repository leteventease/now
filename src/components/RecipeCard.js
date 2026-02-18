import React from 'react';
import './RecipeCard.css';

function RecipeCard({ recipe, isFavorite, onToggleFavorite, onClick }) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(recipe.rating);
    const hasHalfStar = recipe.rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<i key={i} className="fas fa-star"></i>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
      } else {
        stars.push(<i key={i} className="far fa-star"></i>);
      }
    }
    return stars;
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty?.toLowerCase()) {
      case 'easy': return { bg: '#e6f7e6', color: '#0f6e3f' };
      case 'medium': return { bg: '#fff4e0', color: '#b6560c' };
      case 'hard': return { bg: '#ffe9e9', color: '#bc1c1c' };
      default: return { bg: '#f1f5f9', color: '#1e293b' };
    }
  };

  const difficultyStyle = getDifficultyColor(recipe.difficulty);

  return (
    <div className="recipe-card" onClick={onClick}>
      <div 
        className="card-image" 
        style={{ backgroundImage: `url(${recipe.image})` }}
      >
        <span 
          className="difficulty-badge"
          style={{ 
            background: difficultyStyle.bg,
            color: difficultyStyle.color
          }}
        >
          {recipe.difficulty || 'Easy'}
        </span>
        {/* Heart icon on card */}
        <button 
          className={`card-heart ${isFavorite ? 'faved' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <i className={`fa${isFavorite ? 's' : 'r'} fa-heart`}></i>
        </button>
      </div>
      
      <div className="card-content">
        <h3 className="recipe-name">{recipe.name}</h3>
        <span className="cuisine-tag">
          <i className="fas fa-utensils" style={{ marginRight: '4px', fontSize: '0.6rem' }}></i>
          {recipe.cuisine}
        </span>
        
        <div className="rating-row">
          {renderStars()}
          <span className="review-count">({recipe.reviewCount || 0})</span>
        </div>

        <div className="time-row">
          <span><i className="far fa-clock"></i> {recipe.prepTimeMinutes || 15}m</span>
          <span><i className="fas fa-fire"></i> {recipe.cookTimeMinutes || 15}m</span>
        </div>

        <div className="meta-icons">
          <span className="meta-icon-item">
            <i className="fas fa-users"></i> {recipe.servings || 4}
          </span>
          <span className="meta-icon-item">
            <i className="fas fa-bolt"></i> {recipe.caloriesPerServing || 300}kcal
          </span>
        </div>

        {recipe.mealType && (
          <div className="meal-types">
            {recipe.mealType.slice(0, 2).map(type => (
              <span key={type} className="meal-badge">
                <i className="fas fa-tag" style={{ marginRight: '3px', fontSize: '0.6rem' }}></i>
                {type}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeCard;