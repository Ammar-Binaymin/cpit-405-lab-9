import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import RecipeDetail from './components/RecipeDetail';
import About from './components/About';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      
      <footer className="footer">
        <p>CPIT-405 | React Examples</p>
      </footer>
    </div>
  );
}

export default App;

