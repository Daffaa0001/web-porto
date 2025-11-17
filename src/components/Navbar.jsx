import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../index.css'; // Pastikan CSS terimport

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header>
      <div className="container">
        <h1>Dappss</h1>
        <nav>
          <ul>
            <li><Link to="/" className={isActive('/')}>Home</Link></li>
            <li><Link to="/tentang" className={isActive('/tentang')}>Tentang Saya</Link></li>
            <li><Link to="/keahlian" className={isActive('/keahlian')}>Keahlian</Link></li>
            <li><Link to="/portofolio" className={isActive('/portofolio')}>Portofolio</Link></li>
            <li><Link to="/kontak" className={isActive('/kontak')}>Kontak</Link></li>
            <li><Link to="/login" className="login-button">Login</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;