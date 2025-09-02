// // frontend/src/components/Login.js
// import React, { useState } from 'react';
// import axios from '../axios';
// import '../css/Login.css';
// import { Link } from 'react-router-dom';
// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post('/api/auth/login', { email, password });
//       alert('Login successful!');
//       localStorage.setItem('token', response.data.token); // Save token in localStorage
//     } catch (err) {
//       alert('Error: ' + err.response.data.message);
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Login</button>
//       </form>
//       <Link to="/signup">Dont Have an Account? Signup</Link>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import axios from "../axios";
import { Link } from "react-router-dom";
import "../css/Login.css"; // Import CSS

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/auth/login", { email, password });
      alert("Login successful!");
      localStorage.setItem("token", response.data.token);
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Something went wrong"));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        <Link to="/signup">Don't have an account? Signup</Link>
      </div>
    </div>
  );
}

export default Login;
