import { useNavigate } from 'react-router-dom';
import React from 'react';
import { Shield, Mail, Phone, ArrowRight } from 'lucide-react';
import logo from '../NEFILALOGO.png';

const Footer = () => {
  const navigate = useNavigate();
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#' + sectionId);
    }
  };

  return (
    <footer className="footer">
      {/* CTA Final */}
      <div className="ctaSection">
        <div className="wrap">
          <h2 className="ctaTitle">
            La seguridad no es opcional.
            <br />
            Protege tu negocio antes de que sea tarde.
          </h2>
          <button
            className="btn-primary"
            onClick={() => scrollToSection('contacto')}
          >
            Hablar con un Especialista
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Footer Content */}
      <div className="footerContent">
        <div className="wrap">
          <div className="footerGrid">
            {/* Brand Section */}
            <div className="brandSection">
              <div className="footerLogo">
                <img
                  src={logo}
                  alt="Nefila Defense Logo"
                  className="logoImg"
                />
                <span className="logoText">NEFILA DEFENSE</span>
              </div>
              <p className="tagline">
                Tejiendo defensa, atrapando amenazas
              </p>
              <div className="iconWrapper">
                <Shield size={32} color="var(--brand-primary)" strokeWidth={1.5} />
              </div>
            </div>

            {/* Services Links */}
            <div className="linkSection">
              <h4 className="linkTitle">Servicios</h4>
              <ul className="linkList">
                <li className="linkItem">
                  <button onClick={() => scrollToSection('servicios')} className="link">
                    Auditorías de Seguridad
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('resistir')} className="link">
                    Respuesta a Incidentes
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('fortalecer')} className="link">
                    Gestión de Vulnerabilidades
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('cotizacion')} className="link">
                    Cotización
                  </button>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="linkSection">
              <h4 className="linkTitle">Empresa</h4>
              <ul className="linkList">
                <li className="linkItem">
                  <button onClick={() => scrollToSection('inicio')} className="link">
                    Inicio
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('empresa')} className="link">
                    Quiénes Somos
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('metodologia')} className="link">
                    Metodología
                  </button>
                </li>
                <li className="linkItem">
                  <button onClick={() => scrollToSection('contacto')} className="link">
                    Contacto
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="linkSection">
              <h4 className="linkTitle">Contacto</h4>
              <ul className="linkList">
                <li className="contactItem">
                  <Mail size={16} color="var(--brand-primary)" />
                  <a href="mailto:nefila-df@protonmail.com" className="contactLink">
                    nefila-df@protonmail.com
                  </a>
                </li>
                <li className="contactItem">
                  <Phone size={16} color="var(--brand-primary)" />
                  <a href="tel:+50762665041" className="contactLink">
                    +507 62665041
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="copyright">
            <p className="copyrightText">
              © {new Date().getFullYear()} Nefila Defense. Todos los derechos reservados.
            </p>
            <p className="copyrightSubtext">
              Creado por CEO de Nefila Defense Bryan Reyes
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
