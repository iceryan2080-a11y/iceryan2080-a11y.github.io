import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { Shield, Activity, Lock, Brain, Eye, AlertOctagon } from 'lucide-react';
import { serviciosFortalecer } from '../mock';

const iconMap = {
  0: <Shield size={28} />,
  1: <Activity size={28} />,
  2: <Lock size={28} />,
  3: <Brain size={28} />,
  4: <Eye size={28} />,
  5: <AlertOctagon size={28} />,
};

const ServiciosFortalecer = () => {
  return (
    <section id="fortalecer" className="section services">
      <div className="wrap">
        <div className="sectionHead">
          <p className="eyebrow">02 / Fortalecer</p>
          <h2>Protección continua de los activos críticos
          </h2>
          <p className="intro">
            Estos servicios reducen el riesgo de ataques y mejoran la postura de seguridad de forma constante.
          </p>
        </div>

        <ResponsiveGrid className="servicesGrid" label={`Protección continua (${serviciosFortalecer.length})`}>
          {serviciosFortalecer.map((servicio, index) => (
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
            </div>
          ))}
        </ResponsiveGrid>
      </div>
    </section>
  );
};

export default ServiciosFortalecer;
