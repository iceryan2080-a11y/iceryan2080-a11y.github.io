import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { metodologia } from '../mock';

const Metodologia = () => {
  return (
    <section id="metodologia" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <h2 className="title">
            Metodología de Trabajo
          </h2>
          <p className="intro">
            Un proceso claro y sistemático para proteger tu infraestructura digital
          </p>
        </div>

        <ResponsiveGrid className="metodologiaGrid" label="Las cinco etapas">
          {metodologia.map((paso) => (
            <div key={paso.paso} className="tile">
              <div className="pasoNumber">
                {paso.paso}
              </div>
              <div className="checkIcon">
              <CheckCircle2 size={24} color="var(--brand-primary)" />
              </div>
              <h3 className="pasoTitulo">
                {paso.titulo}
              </h3>
              <p className="pasoDesc">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </ResponsiveGrid>
      </div>
    </section>
  );
};

export default Metodologia;
