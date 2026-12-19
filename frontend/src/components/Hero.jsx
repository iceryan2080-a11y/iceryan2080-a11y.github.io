import React, { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import VideoBackground from './VideoBackground';
import defenseImage from '../assets/DEFENSE2.webp';

const Hero = ({ onClose }) => {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="hero-title" onCancel={() => onClose()}>
      <VideoBackground />
      <div className="windowBar">
        <span className="eyebrow">Nefila Defense</span>
        <button className="closeButton" onClick={() => onClose()} aria-label="Cerrar bienvenida">
          <X size={20} />
        </button>
      </div>
      <div className="welcome">
        <div>
          <h2 id="hero-title">Tejiendo defensa, <span>atrapando amenazas</span></h2>
          <p className="intro">
            Protegemos infraestructuras digitales mediante auditorías avanzadas,
            gestión de vulnerabilidades y respuesta a incidentes.
          </p>
          <div className="actionsRow">
            <button className="btn-primary" onClick={() => onClose('cotizacion')}>
              Solicitar auditoría <ArrowRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => onClose('contacto')}>
              Contactar ahora
            </button>
          </div>
        </div>
        <img width="1752" height="762" src={defenseImage} alt="" />
      </div>
    </dialog>
  );
};

export default Hero;
