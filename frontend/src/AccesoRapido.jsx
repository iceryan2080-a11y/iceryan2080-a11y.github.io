import operations from './assets/analisis-de-seguridad-img.jpg';
import React from 'react';
import { ShieldCheck, GraduationCap, LifeBuoy, ArrowRight } from 'lucide-react';

const AccesoRapido = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tarjetas = [
    {
      icon: <ShieldCheck size={32} color="var(--brand-primary)" />,
      titulo: 'Servicios SOC',
      descripcion: 'Monitoreo, auditorías y respuesta a incidentes para proteger tu empresa.',
      cta: 'Ver servicios',
      target: 'servicios',
    },
    {
      icon: <GraduationCap size={32} color="var(--brand-primary)" />,
      titulo: 'Aprender Ciberseguridad',
      descripcion: 'Enseñamos OSINT desde cero y el manejo inicial de sistemas SOC.',
      cta: 'Empezar a aprender',
      target: 'escuela-virtual',
    },
    {
      icon: <LifeBuoy size={32} color="var(--brand-primary)" />,
      titulo: 'Soporte Técnico',
      descripcion: '¿Tienes un problema puntual? Contáctanos y lo resolvemos contigo.',
      cta: 'Contactar',
      target: 'contacto',
    },
  ];

  return (
    <section id="acceso-rapido" className="section">
      <div className="wrap">
        <div className="opening">
          <div>
            <p className="eyebrow">Nefila Defense</p>
            <h1>Tejiendo defensa, <span>atrapando amenazas</span></h1>
          </div>
          <img src={operations} alt="Centro de operaciones de seguridad" />
        </div>
        <div className="tiles">
          {tarjetas.map((tarjeta) => (
            <button
              key={tarjeta.titulo}
              type="button"
              className="tile"
              onClick={() => scrollToSection(tarjeta.target)}
            >
              <span className="iconWrapper">{tarjeta.icon}</span>
              <span className="cardTitle">{tarjeta.titulo}</span>
              <span className="cardText">{tarjeta.descripcion}</span>
              <span className="cta">
                {tarjeta.cta} <ArrowRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccesoRapido;
