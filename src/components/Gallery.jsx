import React, { useContext, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { AuthContext } from "../context/AuthContext";

// products
import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";
import product4 from "../assets/product4.png";
import product5 from "../assets/product5.png";
import product6 from "../assets/product6.png";
import product7 from "../assets/product7.png";
import product8 from "../assets/product8.png";
import product9 from "../assets/product9.png";

const products = [
  { id: 1, name: "Modern Sofa", image: product1 },
  { id: 2, name: "Wooden Chair", image: product2 },
  { id: 3, name: "Glass Table", image: product3 },
  { id: 4, name: "Wall Lamp", image: product4 },
  { id: 5, name: "Bookshelf", image: product5 },
  { id: 6, name: "Decor Plant", image: product6 },
  { id: 7, name: "Modern Window", image: product7 },
  { id: 8, name: "Wooden Lamp", image: product8 },
  { id: 9, name: "Glass Light", image: product9 },
];

const Gallery = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, setPendingProduct } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate network loading delay
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (product) => {
    if (!user) {
      setPendingProduct(product);
      navigate("/login");
      return;
    }
    dispatch(addToCart(product));
  };

  return (
    <>
      <Navbar />
      <section className="home-section" style={{ marginBottom: "350px" }}>
        <h1 className="main-heading">Gallery</h1>

        {loading ? (
          // Loader
          <div className="loader-container">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : (
          // Gallery after loading
          <div className="gallery-container">
            <div className="gallery-grid">
              {products.map((product) => (
                <div key={product.id} className="gallery-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="gallery-img"
                  />
                  <div className="overlay">
                    <button
                      className="gallery-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                    <button className="gallery-btn">♡ Wishlist</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      <Footer />
    </>
  );
};

export default Gallery;
