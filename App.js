import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DeleteProduct from './components/DeleteProduct';
import DisplayTop10 from './components/DisplayTop10';
import DisplayByRating from './components/DisplayByRating';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <ul>
            <li><Link to="/delete">Delete Product</Link></li>
            <li><Link to="/top10">Top 10 Products</Link></li>
            <li><Link to="/byrating">Products by Rating</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/delete" element={<DeleteProduct />} />
          <Route path="/top10" element={<DisplayTop10 />} />
          <Route path="/byrating" element={<DisplayByRating />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
