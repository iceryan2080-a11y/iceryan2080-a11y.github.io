import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { Calculator, ShieldCheck, Zap, Target } from 'lucide-react';

const Cotización = () => {
  return (
    <section id="cotizacion" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <div className="iconTitle">
            <Calculator size={48} color="var(--brand-primary)" />
          </div>
          <h2 className="title">
            Solicitar Cotización
          </h2>
          <p className="intro">
            Estamos preparando el sistema de cotizaciones en línea. Mientras tanto,
            conoce las líneas de servicio y contáctanos por correo o WhatsApp.
          </p>
        </div>

        <div className="noticeMessage">
          <ShieldCheck size={24} color="var(--brand-primary)" />
          <div>
            <p className="noticeTitle">Cotización temporalmente manual</p>
            <p className="noticeText">
              En esta versión pública no almacenamos datos ni formularios.
            </p>
            <p className="noticeText">
              Escríbenos a nefila-df@protonmail.com para recibir una propuesta personalizada.
            </p>
          </div>
        </div>

        <ResponsiveGrid className="cardsGrid" label="Diagnóstico e implementación">
          <div className="tile">
            <div className="infoIcon"><Target size={24} color="var(--brand-primary)" /></div>
            <h3 className="cardTitle">Diagnóstico Inicial</h3>
            <p className="cardText">
              Revisamos contexto técnico, industria y nivel de exposición para definir un plan realista.
            </p>
          </div>

          <div className="tile">
            <div className="infoIcon"><Zap size={24} color="var(--brand-primary)" /></div>
            <h3 className="cardTitle">Implementación</h3>
            <p className="cardText">
              Ejecutamos auditorías y controles priorizados según impacto, urgencia y presupuesto.
            </p>
          </div>
        </ResponsiveGrid>

        <div className="actionsRow">
          <a href="mailto:nefila-df@protonmail.com" className="btn-primary">
            Solicitar por Correo
          </a>
          <a href="https://wa.me/50762665041" target="_blank" rel="noreferrer" className="btn-secondary">
            Solicitar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Cotización;
