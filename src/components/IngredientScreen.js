import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dishesData from '../data/dishes.json';
import ingredientsData from '../data/ingredients.json';
import './IngredientScreen.css';

const IngredientScreen = () => {
  const { dishId } = useParams();
  const navigate = useNavigate();
  
  const dish = dishesData.find(d => d.id === parseInt(dishId));
  const ingredientInfo = ingredientsData[dishId];

  if (!dish || !ingredientInfo) {
    return (
      <div className="ingredient-screen">
        <div className="error-message">
          <h2>Dish not found</h2>
          <button onClick={() => navigate('/')}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="ingredient-screen">
      {/* Header */}
      <div className="ingredient-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ←
        </button>
        <h1>Ingredient list</h1>
      </div>

      {/* Dish Hero Section */}
      <div className="dish-hero">
        <div className="dish-hero-image">
          <img 
            src={dish.image || '/api/placeholder/400/250'} 
            alt={dish.name}
            className="hero-image"
            onError={(e) => {
              e.target.src = '/api/placeholder/400/250';
            }}
          />
          <div className={`hero-veg-indicator ${dish.type === 'VEG' ? 'veg' : 'non-veg'}`}>
            <div className="indicator-dot"></div>
          </div>
        </div>
        
        <div className="dish-hero-info">
          <h2 className="hero-dish-name">{dish.name}</h2>
          <p className="hero-dish-description">{dish.description}</p>
          <div className="hero-meta">
            <span className="hero-category">{dish.category.name}</span>
            <span className="hero-serving">For 2 people</span>
          </div>
        </div>
      </div>

      {/* Ingredients Section */}
      <div className="ingredients-section">
        <h3 className="ingredients-title">Ingredients</h3>
        <div className="ingredients-grid">
          {ingredientInfo.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-item">
              <div className="ingredient-info">
                <span className="ingredient-name">{ingredient.name}</span>
                <span className="ingredient-quantity">{ingredient.quantity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IngredientScreen;