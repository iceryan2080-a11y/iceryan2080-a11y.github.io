import ResponsiveGrid from './ResponsiveGrid';
import React from 'react';
import { Target, Layers, Lightbulb, TrendingUp } from 'lucide-react';

const QuienesSomos = () => {
  const valores = [
    {
      icon: <Target size={32} color="var(--brand-primary)" />,
      titulo: 'Enfoque Práctico',
      descripcion: 'Soluciones reales para amenazas reales'
    },
    {
      icon: <Layers size={32} color="var(--brand-primary)" />,
      titulo: 'Metodologías por Capas',
      descripcion: 'Análisis profundo en cada nivel de seguridad'
    },
    {
      icon: <Lightbulb size={32} color="var(--brand-primary)" />,
      titulo: 'Experiencia Real',
      descripcion: 'Proyectos ejecutados en entornos críticos'
    },
    {
      icon: <TrendingUp size={32} color="var(--brand-primary)" />,
      titulo: 'Visión Empresarial',
      descripcion: 'Seguridad alíneada con objetivos de negocio'
    },
  ];

  return (
    <section id="empresa" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <h2 className="title">
            ¿Quiénes Somos?
          </h2>
          <p className="description">
            Nefila Defense es una empresa especializada en ciberseguridad que combina
            técnicas ofensivas y defensivas para identificar, mitigar y responder a amenazas digitales.
          </p>

          <p className="description">
            Nuestro enfoque se basa en el análisis profundo, el pensamiento crítico y la aplicación
            de tecnologías modernas para anticiparnos a los ataques antes de que ocurran.
          </p>

        </div>
        <ResponsiveGrid className="valoresGrid" label="Nuestros valores">
          {valores.map((valor, index) => (
            <div key={index} className="tile">
              <div className="iconBox">
                {valor.icon}
              </div>
              <h3 className="valorTitulo">
                {valor.titulo}
              </h3>
              <p className="valorDesc">
                {valor.descripcion}
              </p>
            </div>
          ))}
        </ResponsiveGrid>
      </div>
    </section>
  );
};

export default QuienesSomos;
