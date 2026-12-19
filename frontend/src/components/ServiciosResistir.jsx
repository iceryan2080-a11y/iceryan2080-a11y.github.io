import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { Zap, Target, FileSearch, Play } from 'lucide-react';
import { serviciosResistir } from '../mock';

const iconMap = {
  0: <Zap size={28} />,
  1: <Target size={28} />,
  2: <FileSearch size={28} />,
  3: <Play size={28} />,
};

const ServiciosResistir = () => {
  return (
    <section id="resistir" className="section services">
      <div className="wrap">
        <div className="sectionHead">
          <p className="eyebrow">03 / Resistir</p>
          <h2>Respuesta inmediata ante amenazas reales
          </h2>
          <p className="intro">
            Disponibilidad, rapidez y contención efectiva de incidentes.
          </p>
        </div>

        <ResponsiveGrid className="servicesGrid" label={`Respuesta a incidentes (${serviciosResistir.length})`}>
          {serviciosResistir.map((servicio, index) => (
            <div key={servicio.id} className="tile">
              <div className="cardIcon">
                {iconMap[index]}
              </div>
              <h3 className="serviceTitle">
                {servicio.titulo}
              </h3>
              <p className="serviceDesc">
                {servicio.descripcion}
              </p>
              <div className="urgentBadge">
                RESPUESTA 24/7
              </div>
            </div>
          ))}
        </ResponsiveGrid>
      </div>
    </section>
  );
};

export default ServiciosResistir;
