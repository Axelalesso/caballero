
import { useEffect, useRef, useState } from "react";
import "./Servicios.css";

const services = [
  {
    number: "01",
    title: "Construcción de viviendas",
    description:
      "Desarrollamos viviendas unifamiliares desde sus primeras etapas hasta su materialización, cuidando cada detalle constructivo.",
    image: "/img/img-4.jpeg",
    tag: "PROYECTOS RESIDENCIALES",
  },
  {
    number: "02",
    title: "Construcción llave en mano",
    description:
      "Nos ocupamos del proceso integral de construcción para que puedas concretar tu vivienda con tranquilidad y respaldo profesional.",
    image: "/img/img-5.jpeg",
    tag: "SOLUCIONES INTEGRALES",
  },
  {
    number: "03",
    title: "Dirección y ejecución de obra",
    description:
      "Coordinamos y supervisamos cada etapa del proyecto, priorizando la calidad, la planificación y el cumplimiento de los objetivos.",
    image: "/img/img-6.jpeg",
    tag: "GESTIÓN Y CONSTRUCCIÓN",
  },
];

function Servicios() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`servicios ${visible ? "is-visible" : ""}`}
      id="servicios"
      ref={sectionRef}
    >
      {/* ENCABEZADO */}
      <div className="servicios-header">
        <div className="servicios-heading">
          <span className="servicios-eyebrow">
            QUÉ HACEMOS
          </span>

          <h2>
            Construimos espacios.
            <br />
            <em>Materializamos proyectos.</em>
          </h2>
        </div>

        <p>
          Acompañamos cada proyecto con experiencia,
          compromiso y una visión integral de la construcción.
          Desde el primer paso hasta los detalles finales.
        </p>
      </div>

      {/* SERVICIOS */}
      <div className="servicios-list">
        {services.map((service, index) => (
          <article
            className={`servicio-card ${
              activeService === index ? "active" : ""
            }`}
            key={service.number}
            style={{ "--card-delay": `${index * 160}ms` }}
            onMouseEnter={() => setActiveService(index)}
          >
            <div className="servicio-info">
              <span className="servicio-number">
                {service.number}
              </span>

              <div className="servicio-content">
                <span className="servicio-tag">
                  {service.tag}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="#contacto"
                  className="servicio-link"
                >
                  CONSULTAR SERVICIO
                  <span>↗</span>
                </a>
              </div>
            </div>

            <div className="servicio-image">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
              />

              <div className="servicio-image-overlay" />
            </div>
          </article>
        ))}
      </div>

      {/* CIERRE */}
      <div className="servicios-footer">
        <span className="servicios-footer-line" />

        <p>
          ¿Tenés un proyecto en mente?
          <a href="#contacto"> Hablemos de tu próxima obra ↗</a>
        </p>
      </div>
    </section>
  );
}

export default Servicios;
