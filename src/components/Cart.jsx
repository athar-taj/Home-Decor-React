import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/cartSlice";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  return (
    <>
      <Navbar />
      <section className="home-section" style={{ marginBottom: "350px" }}>
        <h1 className="main-heading">Cart</h1>

        {items.length === 0 ? (
          <p className="empty-cart">🛒 Your cart is empty</p>
        ) : (
          <div className="gallery-container">
            <div className="gallery-grid">
              {items.map((item) => (
                <div key={item.id} className="gallery-card cart-card">
                  <img src={item.image} alt={item.name} className="gallery-img" />
                  <div className="overlay cart-overlay">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <div className="cart-btn-group">
                      <button
                        className="gallery-btn"
                        onClick={() => dispatch(increaseQuantity(item.id))}
                      >
                        ➕
                      </button>
                      <button
                        className="gallery-btn"
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        ➖
                      </button>
                      <button
                        className="gallery-btn"
                        onClick={() => dispatch(removeFromCart(item.id))}
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <button className="btn btn-outline-danger" onClick={() => dispatch(clearCart())}>
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </>
  );
};

export default Cart;