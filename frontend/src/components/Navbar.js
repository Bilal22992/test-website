import React from 'react';
import '../css/Navbar.css'; // Custom styles
import logo from '../images/Logo.png'; // Make sure to have the logo in your project
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Cloudifyy Logo" />
        <span>CLOUDIFYY</span>
      </div>

      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/shop">Shop</a></li>
        <li><a href="/categories">Categories</a></li>
        <li><a href="/deals">Deals</a></li>
        <li><a href="/about">About</a></li>
      </ul>

      <div className="navbar-actions">
        <Link to="/login">
        <button className="btn-login" >Login</button>
        </Link>
        
        <button className="btn-cart">🛒</button>
      </div>
    </nav>
  );
};

export default Navbar;
