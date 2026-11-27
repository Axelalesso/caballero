
import { useEffect, useRef, useState } from "react";
import "./Trayectoria.css";

const stats = [
  { number: 50, suffix: "+", label: "Años de experiencia" },
  { number: 100, suffix: "+", label: "Viviendas construidas" },
  { number: 30, suffix: "+", label: "Años en barrios privados" },
];

function Trayectoria() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const duration = 1800;
    const start = performance.now();

    let animationFrame;

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        stats.map((stat) => Math.floor(stat.number * eased))
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [visible]);

  return (
    <section
      className={`trayectoria ${visible ? "is-visible" : ""}`}
      ref={sectionRef}
      id="trayectoria"
    >
      {/* INTRODUCCIÓN */}
      <div className="trayectoria-intro">
        <span className="trayectoria-eyebrow">
          NUESTRA EXPERIENCIA
        </span>

        <h2>
          Construir bien es
          <br />
          <em>una cuestión de experiencia.</em>
        </h2>

        <p>
          Cada proyecto representa años de conocimiento,
          compromiso y dedicación. Desarrollamos viviendas
          pensadas para perdurar, cuidando cada detalle
          desde el inicio hasta la entrega.
        </p>
      </div>

      {/* IMAGEN PRINCIPAL */}
      <div className="trayectoria-image">
        <img
          src="/img/img-3.jpeg"
          alt="Proyecto de construcción de Caballero Construcciones"
        />

        <div className="trayectoria-image-overlay" />

        <div className="trayectoria-image-caption">
          <span>EXPERIENCIA QUE SE CONSTRUYE</span>
        </div>

        <div className="trayectoria-image-number">
          <strong>
            {counts[0]}
            <span>+</span>
          </strong>
          <span>AÑOS CONSTRUYENDO</span>
        </div>
      </div>

      {/* ESTADÍSTICAS */}
      <div className="trayectoria-stats">
        {stats.map((stat, index) => (
          <div
            className="trayectoria-stat"
            key={stat.label}
            style={{ "--delay": `${index * 180}ms` }}
          >
            <span className="stat-number">
              <span>{counts[index]}</span>
              <span className="stat-suffix">
                {stat.suffix}
              </span>
            </span>

            <span className="stat-line" />

            <span className="stat-label">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trayectoria;
