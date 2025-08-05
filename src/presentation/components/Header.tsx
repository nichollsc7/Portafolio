import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <h1 className="logo">JNC</h1>
        </div>
        
        <nav className="navigation">
          <ul className="nav-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#experiencia">Experiencia</a></li>
            <li><a href="#proyectos">Proyectos</a></li>
            <li><a href="#habilidades">Habilidades</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header; 