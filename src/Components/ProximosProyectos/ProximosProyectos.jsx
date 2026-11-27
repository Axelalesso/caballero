
import { useEffect, useRef, useState } from "react";
import "./ProximosProyectos.css";

const proyectos = [
  {
    id: 1,
    nombre: "Residencia contemporánea",
    ubicacion: "Zona Norte, Buenos Aires",
    descripcion:
      "Una nueva vivienda que combina diseño, funcionalidad y calidad constructiva.",
    construccion: "/img/proyecto-casa.jpeg",
    render: "/img/render-casa.jpeg",
  },

  // Para agregar otro proyecto, duplicá este objeto y cambiá sus datos.
];

export default function ProximosProyectos() {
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

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`proximos ${visible ? "is-visible" : ""}`}
      ref={sectionRef}
      id="proximos-proyectos"
    >
      <div className="proximos-container">

        <div className="proximos-header">
          <span className="proximos-eyebrow">
            LO QUE VIENE
          </span>

          <h2>
            Próximos <em>proyectos.</em>
          </h2>

          <p>
            Cada obra comienza con una idea. Compartimos el proceso
            de construcción y la visión de cómo se transformará
            en su resultado final.
          </p>
        </div>

        <div className="proximos-list">
          {proyectos.map((proyecto, index) => (
            <article className="proximo-card" key={proyecto.id}>

              <div className="proximo-info">
                <span className="proximo-number">
                  PROYECTO 0{index + 1}
                </span>

                <h3>{proyecto.nombre}</h3>

                <span className="proximo-location">
                  {proyecto.ubicacion}
                </span>

                <p>{proyecto.descripcion}</p>
              </div>

              <div className="proximo-images">

                <div className="proximo-image-card">
                  <div className="proximo-image">
                    <img
                      src={proyecto.construccion}
                      alt={`Construcción de ${proyecto.nombre}`}
                      loading="lazy"
                    />
                  </div>

                  <div className="proximo-image-label">
                    <span className="label-dot"></span>
                    EN CONSTRUCCIÓN
                  </div>
                </div>

                <div className="proximo-image-card">
                  <div className="proximo-image">
                    <img
                      src={proyecto.render}
                      alt={`Render arquitectónico de ${proyecto.nombre}`}
                      loading="lazy"
                    />
                  </div>

                  <div className="proximo-image-label">
                    <span className="label-dot render-dot"></span>
                    PROYECCIÓN DEL PROYECTO
                  </div>
                </div>

              </div>

            </article>
          ))}
        </div>

        <div className="proximos-footer">
          <span>DEL PROCESO AL RESULTADO</span>
          <div className="proximos-line"></div>
          <span>CABALLERO CONSTRUCCIONES</span>
        </div>

      </div>
    </section>
  );
}
