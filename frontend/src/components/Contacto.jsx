import React from 'react';
import { Mail, Phone, MessageSquare, ShieldAlert } from 'lucide-react';

const Contacto = () => {
  return (
    <section id="contacto" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <h2 className="title">
            Contacto
          </h2>
          <p className="intro">
            ¿Estás listo para proteger tu empresa? Contáctanos ahora
          </p>
        </div>

        <div className="contentWrapper">
          {/* Contact Information */}
          <div className="infoSection">
            <h3 className="infoTitle">
              Información de Contacto
            </h3>

            <div className="contactItem">
              <Mail size={24} color="var(--brand-primary)" />
              <div>
                <p className="contactLabel">Email</p>
                <a href="mailto:nefila-df@protonmail.com" className="contactLink">
                  nefila-df@protonmail.com
                </a>
              </div>
            </div>

            <div className="contactItem">
              <Phone size={24} color="var(--brand-primary)" />
              <div>
                <p className="contactLabel">Teléfono / WhatsApp</p>
                <a href="tel:+50762665041" className="contactLink">
                  +507 62665041
                </a>
              </div>
            </div>

            <div className="contactItem">
              <MessageSquare size={24} color="var(--brand-primary)" />
              <div>
                <p className="contactLabel">Horario de Atención</p>
                <p className="contactText">Lun - Vie: 8:00 AM - 6:00 PM</p>
                <p className="contactText">Emergencias: 24/7</p>
              </div>
            </div>

            <div className="urgencyBox">
              <h4 className="urgencyTitle">¿Incidente de Seguridad?</h4>
              <p className="urgencyText">
                Si estás experimentando un incidente de seguridad activo,
                llámanos inmediatamente.
              </p>
              <a href="tel:+50762665041" className="btn-red">
                Llamar Ahora
              </a>
            </div>
          </div>

          {/* Contact Summary */}
          <div className="formSection">
            <div className="successMessage">
              <ShieldAlert size={24} color="var(--brand-primary)" />
              <div>
                <p className="successTitle">Formulario desactivado temporalmente</p>
                <p className="successText">
                  Esta versión pública no recopila datos en línea.
                </p>
                <p className="successText">
                  Contáctanos por correo o teléfono para atención personalizada.
                </p>
              </div>
            </div>

            <div className="form">
              <div className="staticCard">
                <h4 className="staticTitle">Canales directos</h4>
                <p className="staticText">Correo: nefila-df@protonmail.com</p>
                <p className="staticText">Teléfono: +507 62665041</p>
                <p className="staticText">Horario: Lun - Vie, 8:00 AM - 6:00 PM</p>
              </div>

              <div className="staticCard">
                <h4 className="staticTitle">Cobertura</h4>
                <p className="staticText">Pentesting y auditorías</p>
                <p className="staticText">Respuesta a incidentes 24/7</p>
                <p className="staticText">Fortalecimiento continuo de seguridad</p>
              </div>

              <div className="actionsRow">
                <a href="mailto:nefila-df@protonmail.com" className="btn-primary">
                  Escribir por Correo
                </a>
                <a href="https://wa.me/50762665041" target="_blank" rel="noreferrer" className="btn-secondary">
                  Abrir WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
