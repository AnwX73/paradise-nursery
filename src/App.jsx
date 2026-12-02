import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  const handleGetStarted = () => {
    setShowProducts(true);
  };

  const handleHome = () => {
    setShowProducts(false);
  };

  return (
    <div className="app">
      {!showProducts ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Where Green Meets Serenity</p>

            <button
              className="get-started-button"
              onClick={handleGetStarted}
            >
              Get Started
            </button>
          </div>

          <AboutUs />
        </div>
      ) : (
        <ProductList onHome={handleHome} />
      )}
    </div>
  );
}

export default App;
