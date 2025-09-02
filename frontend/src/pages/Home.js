import React from "react";
import { Link } from "react-router-dom";
import "../css/Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MyStore</h1>
          <p>Your one-stop shop for amazing products at the best prices.</p>
          <Link to="/products">
            <button className="hero-btn">Shop Now</button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img
              src="https://via.placeholder.com/200"
              alt="Product 1"
            />
            <h3>Product 1</h3>
            <p>$20</p>
            <button>Add to Cart</button>
          </div>
          <div className="product-card">
            <img
              src="https://via.placeholder.com/200"
              alt="Product 2"
            />
            <h3>Product 2</h3>
            <p>$35</p>
            <button>Add to Cart</button>
          </div>
          <div className="product-card">
            <img
              src="https://via.placeholder.com/200"
              alt="Product 3"
            />
            <h3>Product 3</h3>
            <p>$50</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

     
    </div>
  );
}

export default Home;
