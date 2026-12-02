import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', price: 15, image: 'photo-1593482892290-f54927ae2b7b', description: 'Improves indoor air quality.' },
      { name: 'Spider Plant', price: 12, image: 'photo-1572688484438-313a6e50c333', description: 'Easy to grow indoors.' },
      { name: 'Peace Lily', price: 18, image: 'photo-1598880940080-ff9a29891b85', description: 'Beautiful and air purifying.' },
      { name: 'Aloe Vera', price: 10, image: 'photo-1509423350716-97f9360b4e09', description: 'A useful medicinal plant.' },
      { name: 'Rubber Plant', price: 20, image: 'photo-1501004318641-b39e6451bec6', description: 'Helps clean indoor air.' },
      { name: 'Boston Fern', price: 16, image: 'photo-1485955900006-10f4d324d411', description: 'Adds freshness to your home.' },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', price: 14, image: 'photo-1499002238440-d264edd596ec', description: 'Provides a relaxing fragrance.' },
      { name: 'Mint', price: 8, image: 'photo-1628556270448-4d4e4148e1b1', description: 'Fresh and aromatic leaves.' },
      { name: 'Rosemary', price: 11, image: 'photo-1515586000433-45406d8e6662', description: 'A fragrant culinary herb.' },
      { name: 'Basil', price: 9, image: 'photo-1618375569909-3c8616cf7733', description: 'Perfect for indoor gardens.' },
      { name: 'Jasmine', price: 19, image: 'photo-1490750967868-88aa4486c946', description: 'Produces fragrant flowers.' },
      { name: 'Lemon Balm', price: 13, image: 'photo-1463320726281-696a485928c7', description: 'Refreshing lemon fragrance.' },
    ],
  },
  {
    category: 'Decorative Plants',
    plants: [
      { name: 'Monstera', price: 25, image: 'photo-1501004318641-b39e6451bec6', description: 'Large decorative leaves.' },
      { name: 'Money Plant', price: 15, image: 'photo-1485955900006-10f4d324d411', description: 'Ideal for indoor decoration.' },
      { name: 'Cactus', price: 10, image: 'photo-1459411621453-7b03977f4bfc', description: 'Requires minimal care.' },
      { name: 'Succulent', price: 12, image: 'photo-1459156212016-c812468e2115', description: 'Small and beautiful plant.' },
      { name: 'ZZ Plant', price: 22, image: 'photo-1545241047-6083a3684587', description: 'Thrives in low light.' },
      { name: 'Fiddle Leaf Fig', price: 30, image: 'photo-1416879595882-3373a0480b5b', description: 'Elegant indoor foliage.' },
    ],
  },
];

function ProductList({ onHome }) {
  const [showCart, setShowCart] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="shop">

      <nav className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <button onClick={onHome}>Home</button>

          <button onClick={() => setShowCart(false)}>
            Plants
          </button>

          <button onClick={() => setShowCart(true)}>
            🛒 Cart ({totalQuantity})
          </button>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="product-list">

          {plantsArray.map((category) => (
            <section key={category.category}>

              <h2 className="category-title">
                {category.category}
              </h2>

              <div className="product-grid">

                {category.plants.map((plant) => {
                  const added = cartItems.some(
                    (item) => item.name === plant.name
                  );

                  const product = {
                    ...plant,
                    image: `https://images.unsplash.com/${plant.image}?w=400&h=300&fit=crop`,
                  };

                  return (
                    <div className="product-card" key={plant.name}>

                      <img
                        src={product.image}
                        alt={plant.name}
                      />

                      <h3>{plant.name}</h3>

                      <p>{plant.description}</p>

                      <h4>${plant.price.toFixed(2)}</h4>

                      <button
                        disabled={added}
                        onClick={() => handleAddToCart(product)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>

                    </div>
                  );
                })}

              </div>

            </section>
          ))}

        </div>
      )}

    </div>
  );
}

export default ProductList;
