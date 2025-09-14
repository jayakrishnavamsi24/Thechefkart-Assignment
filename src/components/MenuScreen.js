import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DishCard from './DishCard';
import dishesData from '../data/dishes.json';
import './MenuScreen.css';

const MenuScreen = () => {
  const [dishes] = useState(dishesData);
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const navigate = useNavigate();

  const categories = [
    { id: 'STARTER', name: 'Starter', key: 'STARTER', icon: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=50' },
    { id: 'MAIN COURSE', name: 'Main Course', key: 'MAIN_COURSE', icon: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=50' },
    { id: 'DESSERT', name: 'Dessert', key: 'DESSERT', icon: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=50' },
    { id: 'SIDES', name: 'Sides', key: 'SIDES', icon: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=50' }
  ];

  // Filter dishes based on category, search, and veg/non-veg filters
  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = dish.mealType === selectedCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVegFilter = (vegFilter && dish.type === 'VEG') || (nonVegFilter && dish.type === 'NON_VEG');
    
    return matchesCategory && matchesSearch && matchesVegFilter;
  });

  // Get count of selected dishes per category
  const getSelectedCountByCategory = (category) => {
    return selectedDishes.filter(dishId => {
      const dish = dishes.find(d => d.id === dishId);
      return dish && dish.mealType === category;
    }).length;
  };

  // Handle dish selection/deselection
  const handleDishSelection = (dishId) => {
    setSelectedDishes(prev => {
      if (prev.includes(dishId)) {
        return prev.filter(id => id !== dishId);
      } else {
        return [...prev, dishId];
      }
    });
  };

  // Handle ingredient navigation
  const handleIngredientClick = (dishId) => {
    navigate(`/ingredients/${dishId}`);
  };

  return (
    <div className="menu-screen">
      {/* Header with back button and title */}
      <div className="menu-header">
        <button className="back-button">←</button>
        <div className="header-content">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search dish for your party..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Category Header with name and icon */}
        <div className="category-header">
          <h2>{categories.find(cat => cat.id === selectedCategory)?.name}</h2>
          <div className="category-icon">
            <img 
              src={categories.find(cat => cat.id === selectedCategory)?.icon || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=50"} 
              alt="category" 
              className="category-image"
            />
          </div>
        </div>

        {/* Veg/Non-Veg Filters */}
        <div className="filters-container">
          <div className="filter-group">
            <label className="filter-label">
              <input
                type="checkbox"
                checked={vegFilter}
                onChange={(e) => setVegFilter(e.target.checked)}
              />
              <span className="veg-indicator"></span>
              <span>Veg</span>
            </label>
            <label className="filter-label">
              <input
                type="checkbox"
                checked={nonVegFilter}
                onChange={(e) => setNonVegFilter(e.target.checked)}
              />
              <span className="non-veg-indicator"></span>
              <span>Non-Veg</span>
            </label>
          </div>
        </div>

        {/* Dish List */}
        <div className="dish-list">
          {filteredDishes.map(dish => (
            <DishCard
              key={dish.id}
              dish={dish}
              isSelected={selectedDishes.includes(dish.id)}
              onSelect={() => handleDishSelection(dish.id)}
              onIngredientClick={() => handleIngredientClick(dish.id)}
            />
          ))}
        </div>
      </div>

      {/* Category Tabs at Bottom */}
      <div className="category-tabs-bottom">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <span className="tab-name">{category.name}</span>
            {getSelectedCountByCategory(category.id) > 0 && (
              <span className="count-badge">{getSelectedCountByCategory(category.id)}</span>
            )}
          </button>
        ))}
      </div>

      {/* Bottom Summary */}
      <div className="bottom-summary">
        <div className="total-count">
          Total Dish Selected {selectedDishes.length}
        </div>
        <button className="continue-button">
          Continue
        </button>
      </div>
    </div>
  );
};

export default MenuScreen;