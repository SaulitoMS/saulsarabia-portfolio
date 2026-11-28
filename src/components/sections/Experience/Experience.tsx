import styles from "./Experience.module.css";

const experiences = [
  {
    company: "Uruz Envía y Recibe",
    role: "Desarrollador Full Stack",
    period: " Noviembre 2025 - presente",
    highlights: [
      "Diseñé e implementé un sistema con Google Maps y Google Fleet que redujo en 60% los kilómetros y tiempos de viaje, permitiendo +50 entregas diarias por chofer y aumentando en 25% la eficiencia de los procesos intervenidos.",
      "Desarrollé la aplicación móvil con seguimiento en tiempo real, escaneo de guías, navegación por voz, prueba de entrega (POD), cobro contra entrega (COD) y firma con coordenadas.",
      "Integré notificaciones en tiempo real a sucursales mediante webhooks y avisos automáticos por WhatsApp cuando el paquete del cliente es el siguiente en entregarse.",
      "Construí un panel analítico con indicadores de ventas, forecast, recursos humanos, inventarios y mapas de calor para apoyar la toma de decisiones.",
      "Creé el portal web con panel administrativo, 99% en Lighthouse SEO, consulta y cotización 90% más rápida y acceso protegido por whitelist de IPs.",
      "Desarrollé una app móvil con validación biométrica respaldada por una API en Python con detección de vida para prevenir suplantaciones."
    ],
  },
  {
    company: "Grupo Quimia",
    role: "Desarrollador de Software",
    period: "Enero 2025 - Noviembre 2025",
    highlights: [
      "Desarrollé la plataforma web administrable para centralizar la presencia digital y el contenido del proyecto.",
      "Construí extensiones personalizadas para adaptar las funcionalidades y flujos internos a las necesidades del negocio.",
      "Implementé envío automatizado de newsletters, optimización de SEO técnico y Google Analytics para medir el rendimiento y alcance.",
    ],
  },
  {
    company: "Uruz Envía y Recibe",
    role: "Practicante",
    period: "Agosto 2024 - Diciembre 2024",
    highlights: [
      "Construí una API RESTful en Python (Flask) con PostgreSQL y WebSockets para el seguimiento de unidades en tiempo real.",
      "Documenté los endpoints de la API para facilitar su consumo, pruebas e integración con otros módulos.",
      "Desarrollé una interfaz web con React, Node.js y Leaflet para automatizar el registro de entradas y salidas de unidades en sucursales.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experiencia"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <div className={styles.inner}>
        <div className={styles.sticky}>
          <div className={styles.badgeRow}>
            <span className={styles.badge}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="6" y1="3" x2="6" y2="15" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M18 9a9 9 0 0 1-9 9" />
              </svg>
              Experiencia
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="experience-title" className={styles.title}>
            Empresas en las que <span className={styles.accent}>he trabajado</span>
          </h2>
        </div>

        <ol className={styles.timeline}>
          {experiences.map((item, i) => (
            <li key={`${item.company}-${i}`} className={styles.item}>
              <span className={styles.marker} aria-hidden="true" />
              <div className={styles.content}>
                <h3 className={styles.company}>{item.company}</h3>
                <p className={styles.meta}>
                  <span>{item.role}</span>
                  <span className={styles.separator} aria-hidden="true" />
                  <em>{item.period}</em>
                </p>
                <ul className={styles.highlights}>
                  {item.highlights.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}