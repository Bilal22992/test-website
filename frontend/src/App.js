// frontend/src/App.js
import React from 'react';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
function App() {
  return (
    <div>
    
<Router>
<Navbar />
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/" element={<Home />} />
  </Routes>
</Router>
     
      
    </div>
  );
}

export default App;
