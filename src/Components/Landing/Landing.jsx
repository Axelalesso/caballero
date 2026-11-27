import React from "react";
import { Link } from "react-router-dom";
import "./Landing.css"
import Hero from "../Hero/Hero";
import Trayectoria from "../Trayectoria/Trayectoria";
import Servicios from "../Servicios/Servicios";
import Proyectos from "../Proyectos/Proyectos";
import ProximosProyectos from "../ProximosProyectos/ProximosProyectos";
import Ubicacion from "../Ubicacion/Ubicacion";
import Contacto from "../Contacto/Contacto";
import Footer from "../Footer/Footer";
import { FaWhatsapp } from "react-icons/fa";
export default function Landing() {
  return (
      <div>
        
      <a
        href="https://wa.me/5491169251686"
        className="whatsapp-float"
        target="_blank"
        >
        <FaWhatsapp />
      </a>

        <Hero/>
        
        <Trayectoria/>

        <Servicios/>
        
        <Proyectos/>

        <ProximosProyectos/>

        <Ubicacion/>

        <Contacto/>

        <Footer/>

    </div>

    
  );
}