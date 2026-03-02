import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import HomePage from './components/HomePage';
import PriceChecker from './components/PriceChecker';
import ApiPractice from './components/APIPractice';
import axios from 'axios';

function Layout() {
  useEffect(() => {
    document.title = 'My App';
  }, []);

  return (
    <div>
      <nav className="navbar">
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/price-checker">Price Checker</Link></li>
          <li><Link to="/api-practice">API Practice</Link></li>
        </ul>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
