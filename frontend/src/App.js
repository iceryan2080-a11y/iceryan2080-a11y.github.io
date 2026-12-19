import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, useLocation } from "react-router-dom";
import Reportes from "./components/Reportes";
import { ThemeProvider } from "./context/ThemeContext";
import AccesoRapido from "./AccesoRapido";
import Header from "./components/Header";
import Hero from "./components/Hero";
import VideoBackground from "./components/VideoBackground";
import QuienesSomos from "./components/QuienesSomos";
import EscuelaVirtual from "./components/EscuelaVirtual";
import ServiciosConocer from "./components/ServiciosConocer";
import ServiciosFortalecer from "./components/ServiciosFortalecer";
import ServiciosResistir from "./components/ServiciosResistir";
import Metodologia from "./components/Metodologia";
import Cotizacion from "./components/Cotizacion";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";

function Site() {
  const { pathname, hash } = useLocation();
  const reportes = /^\/reportes\/?$/.test(pathname);

  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  const [mostrarHero, setMostrarHero] = useState(() => (
    !reportes && !hash && window.sessionStorage.getItem("nefila_hero_seen") !== "1"
  ));

  const cerrarHero = (sectionId) => {
    window.sessionStorage.setItem("nefila_hero_seen", "1");
    setMostrarHero(false);

    if (sectionId) {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  return (
    <div className="App">
      {(reportes || !mostrarHero) && <VideoBackground />}
      <Header />
      {reportes ? <Reportes /> : (
        <main id="inicio">
          <AccesoRapido />
          {mostrarHero && <Hero onClose={cerrarHero} />}
          <QuienesSomos />
          <EscuelaVirtual />
          <ServiciosConocer />
          <ServiciosFortalecer />
          <ServiciosResistir />
          <Metodologia />
          <Cotizacion />
          <Contacto />
        </main>
      )}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Site />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
