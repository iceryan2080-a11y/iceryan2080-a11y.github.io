import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../NEFILALOGO.png';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#' + sectionId);
    }
    setMenuOpen(false);
  };

  return (
    <header>
      <div className="wrap">
        <div className="logo">
          <img
            src={logo}
            alt="Nefila Defense Logo"
            className="logoImg"
          />
          <span className="logoText">NEFILA DEFENSE</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <button onClick={() => scrollToSection('inicio')} className="navLink">Inicio</button>
          <button onClick={() => scrollToSection('servicios')} className="navLink">Servicios</button>
          <button onClick={() => scrollToSection('escuela-virtual')} className="navLink">Escuela</button>
          <button onClick={() => scrollToSection('metodologia')} className="navLink">Metodología</button>
          <button onClick={() => scrollToSection('cotizacion')} className="navLink">Cotización</button>
          <button onClick={() => scrollToSection('contacto')} className="navLink">Contacto</button>
          <Link className="navLink" to="/reportes" onClick={() => setMenuOpen(false)}>Reportes</Link>
        </nav>

        <div className="actions">
          <button
            type="button"
            className="themeButton"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobileMenu">
          <button onClick={() => scrollToSection('inicio')} className="mobileNavLink">Inicio</button>
          <button onClick={() => scrollToSection('servicios')} className="mobileNavLink">Servicios</button>
          <button onClick={() => scrollToSection('escuela-virtual')} className="mobileNavLink">Escuela</button>
          <button onClick={() => scrollToSection('metodologia')} className="mobileNavLink">Metodología</button>
          <button onClick={() => scrollToSection('cotizacion')} className="mobileNavLink">Cotización</button>
          <button onClick={() => scrollToSection('contacto')} className="mobileNavLink">Contacto</button>
          <Link className="mobileNavLink" to="/reportes" onClick={() => setMenuOpen(false)}>Reportes</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
