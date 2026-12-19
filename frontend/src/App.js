import React, { useState } from "react";
import "./App.css";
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

function App() {
  const [mostrarHero, setMostrarHero] = useState(() => (
    window.sessionStorage.getItem("nefila_hero_seen") !== "1"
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
    <ThemeProvider>
      <div className="App">
        {!mostrarHero && <VideoBackground />}
        <Header />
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
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
