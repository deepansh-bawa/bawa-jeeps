// src/pages/Login.js
import React from 'react';
import { Link } from 'react-router-dom'; // ✅ This was missing
import './Login.css';

const Login = () => {
  return (
    <div className="login-container">
      <form className="login-form">
        <h2>Welcome Back</h2>
        <p className="sub-heading">Please login to continue</p>
        
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/register">Register</Link></p>
        </div>
      </form>
    </div>
  );
};

export default Login;
