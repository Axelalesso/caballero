
import { useEffect, useRef, useState } from "react";
import "./Ubicacion.css";

const zonas = [
  "Nordelta",
  "Tigre",
  "Pilar",
  "Escobar",
  "Luján",
  "Canning",
  "Hudson",
  "Berazategui",
];

export default function Ubicacion() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`ubicacion ${visible ? "is-visible" : ""}`}
      id="ubicacion"
      ref={sectionRef}
    >
      <div className="ubicacion-container">

        <div className="ubicacion-header">
          <span className="ubicacion-eyebrow">
            NUESTRA COBERTURA
          </span>

          <h2>
            Construimos donde
            <br />
            <em>comienza tu proyecto.</em>
          </h2>

          <p>
            Desarrollamos proyectos de construcción en diferentes
            localidades de Buenos Aires, acompañando a cada cliente
            desde la planificación hasta la ejecución de su vivienda.
          </p>
        </div>

        <div className="ubicacion-content">

          <div className="ubicacion-zonas">
            <div className="zonas-heading">
              <span className="zonas-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>

              <div>
                <h3>Áreas de trabajo</h3>
                <span>Provincia de Buenos Aires</span>
              </div>
            </div>

            <div className="zonas-grid">
              {zonas.map((zona, index) => (
                <div className="zona-item" key={zona}>
                  <span className="zona-number">
                    0{index + 1}
                  </span>
                  <span>{zona}</span>
                  <span className="zona-arrow">↗</span>
                </div>
              ))}
            </div>

            <div className="ubicacion-note">
              <span className="note-line"></span>
              <p>
                También desarrollamos proyectos en otras localidades
                según las características de cada obra.
              </p>
            </div>
          </div>

          <div className="ubicacion-map">
            <iframe
              title="Mapa de zonas de trabajo de Caballero Construcciones"
              src="https://www.google.com/maps?q=Nordelta,Tigre,Buenos+Aires,Argentina&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="map-caption">
              <span className="map-caption-dot"></span>
              ZONA DE OPERACIONES
            </div>
          </div>

        </div>

        <div className="ubicacion-bottom">
          <span>BUENOS AIRES · ARGENTINA</span>
          <span>EXPERIENCIA QUE CONSTRUYE</span>
        </div>

      </div>
    </section>
  );
}
