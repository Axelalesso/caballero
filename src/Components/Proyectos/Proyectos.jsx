
import { useEffect, useRef, useState } from "react";
import "./Proyectos.css";

const projects = [
  {
    id: 1,
    number: "01",
    name: "CASA ORILLA (Best Luxury Single Residence)",
    location: "Junín, provincia de Buenos Aires",
    category: "residencia individual de lujo",
    cover: "/img/casa-junin.jpeg",
    images: [
      "/img/casa-junin2.jpeg",
      "/img/casa-junin3.jpeg",
      "/img/casa-junin4.jpeg",
      "/img/casa-junin5.jpeg",
      "/img/casa-junin6.jpeg",
      "/img/casa-junin7.jpeg",
      "/img/casa-junin8.jpeg",
      "/img/casa-junin9.jpeg",
      "/img/casa-junin10.jpeg",
    ],
  },
  {
    id: 2,
    number: "02",
    name: "",
    location: "Lagos de San Eliseo",
    category: "CONSTRUCCIÓN RESIDENCIAL",
    cover: "/img/img-2.jpeg",
    images: [
      "/img/casa-lagos.jpeg",
      "/img/casa-lagos2.jpeg",
      "/img/casa-lagos3.jpeg",
      "/img/casa-lagos4.jpeg",
      "/img/casa-lagos5.jpeg",
      "/img/casa-lagos6.jpeg",
      "/img/casa-lagos7.jpeg",
    ],
  },
  {
    id: 3,
    number: "03",
    name: "",
    location: "Saint Thomas",
    category: "CONSTRUCCIÓN RESIDENCIAL",
    cover: "/img/img-6.jpeg",
    images: [
      "/img/casa-thomas.jpeg",
      "/img/casa-thomas2.jpeg",
    ],
  },
  {
    id: 4,
    number: "04",
    name: "",
    location: "Nordelta",
    category: "CONSTRUCCIÓN RESIDENCIAL",
    cover: "/img/casa-nordelta.jpeg",
    images: [
      "/img/casa-nordelta2.jpeg",
      "/img/casa-nordelta3.jpeg",
      "/img/casa-nordelta4.jpeg",
    ],
  },
  {
    id: 5,
    number: "05",
    name: "CASA GANADORA DEL AMERICAS PROPERTY AWARDS",
    location: "La Providencia ",
    category: "CONSTRUCCIÓN RESIDENCIAL",
    cover: "/img/casa-providencia3.jpeg",
    images: [
      "/img/casa-providencia.jpeg",
      "/img/casa-providencia2.jpeg",
      "/img/casa-providencia4.jpeg",
      "/img/casa-providencia5.jpeg",
    ],
  },
  {
    id: 6,
    number: "06",
    name: "",
    location: "Terralagos",
    category: "CONSTRUCCIÓN RESIDENCIAL",
    cover: "/img/casa-terralagos5.jpeg",
    images: [
      "/img/casa-terralagos.jpeg",
      "/img/casa-terralagos2.jpeg",
      "/img/casa-terralagos3.jpeg",
      "/img/casa-terralagos4.jpeg",
    ],
  },
];

function Proyectos() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // Animación de entrada al hacer scroll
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

  // Bloquear scroll y manejar teclado cuando la galería está abierta
  useEffect(() => {
    if (!activeProject) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, activeImage]);

  const openGallery = (project) => {
    setActiveProject(project);
    setActiveImage(0);
  };

  const closeGallery = () => {
    setActiveProject(null);
    setActiveImage(0);
  };

  const nextImage = () => {
    if (!activeProject) return;

    setActiveImage((current) =>
      (current + 1) % activeProject.images.length
    );
  };

  const previousImage = () => {
    if (!activeProject) return;

    setActiveImage((current) =>
      (current - 1 + activeProject.images.length) %
      activeProject.images.length
    );
  };

  return (
    <>
      <section
        className={`proyectos ${visible ? "is-visible" : ""}`}
        id="proyectos"
        ref={sectionRef}
      >
        {/* ENCABEZADO */}
        <div className="proyectos-header">
          <div>
            <span className="proyectos-eyebrow">
              NUESTRO TRABAJO
            </span>

            <h2>
              Obras que hablan
              <br />
              <em>por nosotros.</em>
            </h2>
          </div>

          <p>
            Cada proyecto refleja nuestra forma de construir:
            atención por los detalles, calidad y compromiso
            en cada etapa.
          </p>
        </div>

        {/* GRILLA DE PROYECTOS */}
        <div className="proyectos-grid">
          {projects.map((project, index) => (
            <button
              type="button"
              className={`proyecto-card ${
                index === 0 ? "proyecto-featured" : ""
              }`}
              key={project.id}
              style={{ "--project-delay": `${index * 140}ms` }}
              onClick={() => openGallery(project)}
              aria-label={`Ver galería de ${project.name}`}
            >
              <div className="proyecto-image">
                <img
                  src={project.cover}
                  alt={project.name}
                  loading="lazy"
                />

                <div className="proyecto-image-overlay" />

                <span className="proyecto-view">
                  VER PROYECTO <span>↗</span>
                </span>

                <span className="proyecto-number">
                  {project.number}
                </span>
              </div>

              <div className="proyecto-details">
                <div>
                  <span className="proyecto-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>
                  <p>{project.location}</p>
                </div>

                <span className="proyecto-arrow">↗</span>
              </div>
            </button>
          ))}
        </div>

        {/* PIE */}
        <div className="proyectos-footer">
          <span />
          <p>
            Cada obra es el resultado de una idea
            <br className="mobile-break" /> llevada a la realidad.
          </p>
          <span />
        </div>
      </section>

      {/* GALERÍA INMERSIVA */}
      {activeProject && (
        <div
          className="gallery-modal"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${activeProject.name}`}
        >
          <div
            className="gallery-container"
            onClick={(event) => event.stopPropagation()}
          >
            {/* BARRA SUPERIOR */}
            <div className="gallery-topbar">
              <div>
                <span className="gallery-eyebrow">
                  CABALLERO CONSTRUCCIONES
                </span>
                <h3>{activeProject.name}</h3>
              </div>

              <button
                type="button"
                className="gallery-close"
                onClick={closeGallery}
                aria-label="Cerrar galería"
              >
                ×
              </button>
            </div>

            {/* IMAGEN PRINCIPAL */}
            <div className="gallery-main">
              <button
                type="button"
                className="gallery-arrow gallery-prev"
                onClick={previousImage}
                aria-label="Fotografía anterior"
              >
                ‹
              </button>

              <img
                key={`${activeProject.id}-${activeImage}`}
                src={activeProject.images[activeImage]}
                alt={`${activeProject.name} - fotografía ${activeImage + 1}`}
              />

              <button
                type="button"
                className="gallery-arrow gallery-next"
                onClick={nextImage}
                aria-label="Fotografía siguiente"
              >
                ›
              </button>
            </div>

            {/* INFORMACIÓN Y MINIATURAS */}
            <div className="gallery-bottom">
              <div className="gallery-counter">
                <span>
                  {String(activeImage + 1).padStart(2, "0")}
                </span>
                {" / "}
                {String(activeProject.images.length).padStart(2, "0")}
              </div>

              <div className="gallery-thumbnails">
                {activeProject.images.map((image, index) => (
                  <button
                    type="button"
                    key={image}
                    className={`gallery-thumbnail ${
                      activeImage === index ? "selected" : ""
                    }`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver fotografía ${index + 1}`}
                    aria-pressed={activeImage === index}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>

              <span className="gallery-location">
                {activeProject.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Proyectos;
