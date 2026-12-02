import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1,
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert('Coming Soon!');
  };

  return (
    <div className="shopping-cart">

      <h1>Shopping Cart</h1>

      <h2>
        Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
      </h2>

      <h3>
        Total Items: {calculateTotalQuantity()}
      </h3>

      {cartItems.length === 0 && (
        <p>Your shopping cart is empty.</p>
      )}

      {cartItems.map((item) => (
        <div className="cart-item" key={item.name}>

          <img
            src={item.image}
            alt={item.name}
            className="cart-image"
          />

          <div className="cart-details">

            <h3>{item.name}</h3>

            <p>
              Unit Price: ${item.price.toFixed(2)}
            </p>

            <div className="quantity-controls">

              <button onClick={() => handleDecrement(item)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => handleIncrement(item)}>
                +
              </button>

            </div>

            <p>
              Total Cost: ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              className="delete-button"
              onClick={() => handleRemove(item.name)}
            >
              Delete
            </button>

          </div>

        </div>
      ))}

      <div className="cart-actions">

        <button onClick={onContinueShopping}>
          Continue Shopping
        </button>

        <button onClick={handleCheckout}>
          Checkout
        </button>

      </div>

    </div>
  );
}

export default CartItem;
