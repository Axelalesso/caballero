
import { useState } from "react";
import "./Contacto.css";

const ACCESS_KEY = "f6f96c9a-72a2-46e8-900d-6d635a5cdbe6";

const initialForm = {
  nombre: "",
  email: "",
  telefono: "",
  metros: "",
  zona: "",
  planos: "",
  mensaje: "",
  website: "",
};

export default function Contacto() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "loading") return;

    setStatus("loading");

    try {
      const formData = new FormData(e.currentTarget);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Error al enviar");
      }

      setForm(initialForm);
      setStatus("success");

    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section className="contacto" id="contacto">
      <div className="contacto-container">

        <div className="contacto-intro">
          <span className="contacto-eyebrow">
            HABLEMOS DE TU PROYECTO
          </span>

          <h2>
            El próximo proyecto
            <br />
            <em>puede ser el tuyo.</em>
          </h2>

          <p>
            Contanos qué tenés en mente. Nuestro equipo analizará
            tu proyecto y se pondrá en contacto con vos.
          </p>

          <div className="contacto-extra">
            <span className="contacto-extra-line"></span>
            <span>CONSTRUIMOS EN ZONA NORTE Y OESTE</span>
          </div>
        </div>

        <div className="contacto-form-wrapper">

          {status === "success" ? (
            <div className="contacto-feedback success">
              <span className="feedback-icon">✓</span>
              <h3>¡Consulta enviada!</h3>
              <p>
                Recibimos los detalles de tu proyecto.
                Nos pondremos en contacto con vos a la brevedad.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <span>01 — NUEVA CONSULTA</span>
                <p>
                  Completá los detalles de tu obra y te
                  contactaremos a la brevedad.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="contacto-form"
              >
                <input
                  type="hidden"
                  name="access_key"
                  value={ACCESS_KEY}
                />

                <input
                  type="hidden"
                  name="subject"
                  value="Nueva consulta de obra - Caballero Construcciones"
                />

                <input
                  type="hidden"
                  name="from_name"
                  value="Web Caballero Construcciones"
                />

                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex="-1"
                  autoComplete="off"
                  style={{ display: "none" }}
                />

                <div className="form-group">
                  <label htmlFor="nombre">NOMBRE COMPLETO</label>
                  <input
                    id="nombre"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Ej. Juan Pérez"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">EMAIL</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="correo@empresa.com"
                      autoComplete="email"
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="telefono">TELÉFONO</label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="11 5031 4600"
                      autoComplete="tel"
                      maxLength={50}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="metros">
                      METROS CUADRADOS (m²)
                    </label>
                    <input
                      id="metros"
                      name="metros"
                      type="number"
                      min="1"
                      step="any"
                      value={form.metros}
                      onChange={handleChange}
                      placeholder="Ej. 150"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="zona">ZONA DE LA OBRA</label>
                    <input
                      id="zona"
                      name="zona"
                      value={form.zona}
                      onChange={handleChange}
                      placeholder="Ej. Nordelta, Tigre"
                      maxLength={120}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="planos">¿TIENE PLANOS?</label>
                  <select
                    id="planos"
                    name="planos"
                    value={form.planos}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Seleccione una opción
                    </option>
                    <option value="Sí, tengo planos">
                      Sí, tengo planos
                    </option>
                    <option value="No, todavía no tengo">
                      No, todavía no tengo
                    </option>
                    <option value="Estoy en proceso">
                      Estoy en proceso
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mensaje">
                    MENSAJE O REQUERIMIENTO
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Describa brevemente su necesidad..."
                    rows="4"
                    maxLength={3000}
                    required
                  />
                </div>

                <div className="contacto-honeypot">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </div>

                {status === "error" && (
                  <p className="form-error" role="alert">
                    No pudimos enviar tu consulta. Intentá nuevamente.
                  </p>
                )}

                <button
                  className="contacto-submit"
                  type="submit"
                  disabled={status === "loading"}
                >
                  <span>
                    {status === "loading"
                      ? "ENVIANDO CONSULTA..."
                      : "ENVIAR CONSULTA"}
                  </span>
                  <span className="submit-arrow">↗</span>
                </button>

                <p className="form-privacy">
                  Tus datos serán utilizados únicamente para
                  responder a tu consulta.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
