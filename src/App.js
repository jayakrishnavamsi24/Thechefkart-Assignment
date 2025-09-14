import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MenuScreen from './components/MenuScreen';
import IngredientScreen from './components/IngredientScreen';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MenuScreen />} />
          <Route path="/ingredients/:dishId" element={<IngredientScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
