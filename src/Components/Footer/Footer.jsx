
import "./Footer.css";

export default function Footer() {
  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Trayectoria", href: "#trayectoria" },
    { label: "Servicios", href: "#servicios" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Contacto", href: "#contacto" },
  ];

  const zonas = [
    "Nordelta",
    "Tigre",
    "Pilar",
    "Escobar",
    "Canning",
    "Hudson",
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BLOQUE PRINCIPAL */}
        <div className="footer-main">

          <div className="footer-brand">
            <a href="#inicio" className="footer-logo">
              <span className="footer-logo-name">
                CABALLERO
              </span>
              <span className="footer-logo-subtitle">
                CONSTRUCCIONES
              </span>
            </a>

            <p>
              Construimos espacios para vivir.
              Proyectos pensados en cada detalle,
              con experiencia y compromiso.
            </p>

            <a href="#contacto" className="footer-cta">
              Hablemos de tu proyecto
              <span>↗</span>
            </a>
          </div>

          {/* NAVEGACIÓN */}
          <div className="footer-column">
            <h4>NAVEGACIÓN</h4>

            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ZONAS */}
          <div className="footer-column">
            <h4>ÁREAS DE TRABAJO</h4>

            <ul>
              {zonas.map((zona) => (
                <li key={zona}>
                  <span>{zona}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACTO */}
          <div className="footer-column footer-contact">
            <h4>CONTACTO</h4>

              <p>
                ¿Tenés un proyecto en mente?
                Estamos para escucharte.
              </p>

              <a href="#contacto" className="footer-contact-link">
                  Solicitar presupuesto
                <span>↗</span>
              </a>

              <a
                href="https://www.instagram.com/caballero_construcciones/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-instagram"
                >
                <span className="instagram-icon">◎</span>
                  Seguinos en Instagram
                <span className="instagram-arrow">↗</span>
              </a>
          </div>
        </div>

        {/* FRASE DECORATIVA */}
        <div className="footer-statement">
          <span>DISEÑAMOS. CONSTRUIMOS. TRANSFORMAMOS.</span>
          <h2>Construir es crear futuro.</h2>
        </div>

        {/* BARRA INFERIOR */}
        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Caballero Construcciones.
            Todos los derechos reservados.
          </span>

          <a
            href="https://www.alessocode.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit"
          >
            Desarrollado por <strong>AlessoCode</strong>
            <span>↗</span>
          </a>

        </div>

      </div>
    </footer>
  );
}
