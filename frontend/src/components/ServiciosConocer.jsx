import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { Search, Users, Globe, Smartphone, Cloud, Cpu, Code } from 'lucide-react';
import { serviciosConocer } from '../mock';

const iconMap = {
  0: <Search size={28} />,
  1: <Users size={28} />,
  2: <Globe size={28} />,
  3: <Smartphone size={28} />,
  4: <Cloud size={28} />,
  5: <Cpu size={28} />,
  6: <Code size={28} />,
};

const ServiciosConocer = () => {
  return (
    <section id="servicios" className="section services">
      <div className="wrap">
        <div className="sectionHead">
          <p className="eyebrow">01 / Conocer</p>
          <h2>Identificamos riesgos antes de que se conviertan en ataques
          </h2>
          <p className="intro">
            Estas auditorías permiten entender la superficie de ataque real de tu organización.
          </p>
        </div>

        <ResponsiveGrid className="servicesGrid" label={`Auditorías y pruebas (${serviciosConocer.length})`}>
          {serviciosConocer.map((servicio, index) => (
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

export default ServiciosConocer;
