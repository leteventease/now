import React from 'react';
import './Filters.css';

const Filters = ({ filters, onFilterChange, onClearFilters }) => {
  const cuisineOptions = ['All Cuisine', 'Italian', 'Asian', 'American', 'Mexican', 'Mediterranean', 'Pakistani'];
  const difficultyOptions = ['All Difficulty', 'Easy', 'Medium', 'Hard'];
  const mealTypeOptions = ['All Meal Type', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Appetizer'];

  const handleFilterClick = (filterType, value) => {
    // Convert display values to actual filter values
    let filterValue = value;
    if (value.startsWith('All ')) {
      filterValue = 'all';
    }
    onFilterChange(filterType, filterValue);
  };

  const getDisplayValue = (filterType) => {
    const value = filters[filterType];
    if (value === 'all') {
      switch(filterType) {
        case 'cuisine': return 'All Cuisine';
        case 'difficulty': return 'All Difficulty';
        case 'mealType': return 'All Meal Type';
        default: return 'All';
      }
    }
    return value;
  };

  return (
    <div className="filters-section">
      <div className="filters-row">
        <FilterGroup
          label="CUISINE"
          options={cuisineOptions}
          currentValue={getDisplayValue('cuisine')}
          filterType="cuisine"
          onFilterChange={handleFilterClick}
        />
        
        <FilterGroup
          label="DIFFICULTY"
          options={difficultyOptions}
          currentValue={getDisplayValue('difficulty')}
          filterType="difficulty"
          onFilterChange={handleFilterClick}
        />
        
        <FilterGroup
          label="MEAL TYPE"
          options={mealTypeOptions}
          currentValue={getDisplayValue('mealType')}
          filterType="mealType"
          onFilterChange={handleFilterClick}
        />

        <button className="clear-filters-btn" onClick={onClearFilters}>
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

const FilterGroup = ({ label, options, currentValue, filterType, onFilterChange }) => (
  <div className="filter-group">
    <span className="filter-label">{label}</span>
    <div className="filter-chips">
      {options.map(option => (
        <button
          key={option}
          className={`filter-chip ${currentValue === option ? 'active' : ''}`}
          onClick={() => onFilterChange(filterType, option)}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);

export default Filters;