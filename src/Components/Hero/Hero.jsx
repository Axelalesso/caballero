
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-eyebrow">
          ARQUITECTURA · CONSTRUCCIÓN · EXCELENCIA
        </span>

        <h1>
          Construimos hogares.
          <br />
          <span>Creamos historias.</span>
        </h1>

        <p>
          Viviendas unifamiliares diseñadas y construidas
          con excelencia, compromiso y más de 50 años
          de experiencia familiar.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="hero-button primary">
            Descubrir proyectos
            <span>↗</span>
          </a>

          <a href="#contacto" className="hero-button secondary">
            Hablemos de tu proyecto
          </a>
        </div>

      </div>

      <div className="hero-bottom">
        <span>BUENOS AIRES · ARGENTINA</span>
      </div>

    </section>
  );
}
