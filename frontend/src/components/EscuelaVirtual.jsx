import ResponsiveGrid from './ResponsiveGrid';
import students from '../assets/nefilaimgestudent.jpg';
import React from 'react';
import { FileText, FlaskConical, Radar, Search, Zap } from 'lucide-react';

const etapas = [
  {
    numero: 1,
    titulo: 'Reconocimiento',
    descripcion: 'Recolección de información sobre el objetivo.',
    Icono: Search,
  },
  {
    numero: 2,
    titulo: 'Escaneo',
    descripcion: 'Identificación de sistemas, puertos y servicios activos.',
    Icono: Radar,
  },
  {
    numero: 3,
    titulo: 'Hipótesis y Escaneo Activo',
    descripcion: 'Análisis y comprobación de vulnerabilidades potenciales.',
    Icono: FlaskConical,
  },
  {
    numero: 4,
    titulo: 'Explotación',
    descripcion: 'Validación práctica de las vulnerabilidades encontradas.',
    Icono: Zap,
  },
  {
    numero: 5,
    titulo: 'Informe',
    descripcion: 'Documentación profesional de hallazgos y recomendaciones.',
    Icono: FileText,
  },
];

const EscuelaVirtual = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="escuela-virtual" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <p className="eyebrow">Formación práctica y guiada</p>
          <h2 className="title">Escuela Virtual Nefila</h2>
          <p className="intro">
            En Nefila contamos con experiencia real en el sector de la ciberseguridad y creemos en formar conciencia sobre los retos del mundo digital, tanto en jóvenes como en nuevos profesionales que se inician en esta industria. Por eso creamos nuestra Escuela Virtual: un programa guiado con una clase semanal, diseñado para acompañarte paso a paso en el camino hacia convertirte en un verdadero profesional de ciberseguridad y pentesting.
          </p>
          <img src={students} width="554" height="391" alt="" loading="lazy" />
        </div>

        <ResponsiveGrid className="tiles" label="Contenido de las clases">
          {etapas.map(({ numero, titulo, descripcion, Icono }) => (
            <article key={numero} className="tile">
              <div className="cardTop">
                <span className="number">{numero}</span>
                <Icono size={30} color="var(--brand-primary)" strokeWidth={1.8} />
              </div>
              <h3 className="cardTitle">{titulo}</h3>
              <p className="cardText">{descripcion}</p>
            </article>
          ))}
        </ResponsiveGrid>

        <button type="button" className="btn-primary" onClick={() => scrollToSection('contacto')}>
          Inscríbete a la clase semanal
        </button>
      </div>
    </section>
  );
};

export default EscuelaVirtual;
