import React from 'react';
import './DishCard.css';

const DishCard = ({ dish, isSelected, onSelect, onIngredientClick }) => {
  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <div className="dish-image-container">
        <img 
          src={dish.image || '/api/placeholder/120/120'} 
          alt={dish.name}
          className="dish-image"
          onError={(e) => {
            e.target.src = '/api/placeholder/120/120';
          }}
        />
        <div className={`veg-indicator ${dish.type === 'VEG' ? 'veg' : 'non-veg'}`}>
          <div className="indicator-dot"></div>
        </div>
      </div>
      
      <div className="dish-info">
        <div className="dish-content">
          <h3 className="dish-name">{dish.name}</h3>
          <p className="dish-category">{dish.category.name}</p>
          <p className="dish-description">{dish.description}</p>
        </div>
        
        <div className="dish-actions">
          <button 
            className="ingredient-button"
            onClick={onIngredientClick}
          >
            🧾 Ingredient
          </button>
          
          <button 
            className={`add-button ${isSelected ? 'remove' : 'add'}`}
            onClick={onSelect}
          >
            {isSelected ? 'Remove' : 'Add +'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;