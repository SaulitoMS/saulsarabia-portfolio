import type { Locale } from "./config";

const es = {
  loading: "Cargando contenido",
    notFound: {
    badge: "Error 404",
    titleStart: "Esta página",
    titleAccent: "no existe",
    text: "Puede que el enlace esté roto o que la página se haya movido. Vuelve al inicio o revisa mis proyectos.",
    home: "Volver al inicio",
    projects: "Ver proyectos",
  },
  meta: {
    ogLocale: "es_MX",
    jobTitle: "Desarrollador Full Stack",
    breadcrumbHome: "Inicio",
    breadcrumbProjects: "Proyectos",
    home: {
      title: "Saúl Sarabia | Desarrollador Full Stack",
      description:
        "Portafolio de Saúl Sarabia, desarrollador full stack. Proyectos web, aplicaciones y soluciones a la medida.",
    },
    projects: {
      title: "Proyectos",
      description:
        "Proyectos de Saúl Sarabia, desarrollador full stack: aplicaciones web, plataformas y herramientas desarrolladas de principio a fin.",
    },
    about: {
      title: "Sobre mí",
      description:
        "Conoce a Saúl Sarabia, ingeniero en software y desarrollador full stack: experiencia, enfoque de trabajo y tecnologías con las que construye productos web.",
    },
    contact: {
      title: "Contacto",
      description:
        "Contacta a Saúl Sarabia, desarrollador full stack. Cuéntame tu idea o proyecto y te respondo lo antes posible.",
    },
  },
  nav: {
    aria: "Principal",
    home: "Inicio",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    projects: "proyectos",
    about: "sobre mí",
    contact: "contacto",
    playlist: "playlist",
    cv: "CV",
    language: "Idioma",
  },
  footer: {
    aria: "Pie de página",
    rights: "Todos los derechos reservados.",
  },
  hero: {
    aria: "Inicio",
    srName: "Saúl Sarabia, ",
    imageAlt:
      "Portada del portafolio de Saúl Sarabia, desarrollador full stack",
    tagline:
      "Construyo aplicaciones web, móviles y sistemas logísticos de principio a fin.",
    projects: "Ver proyectos",
    contact: "Contacto",
  },
  projectsSection: {
    badge: "Proyectos",
    titleStart: "Proyectos",
    titleAccent: "destacados",
    subtitle:
      "El nivel de calidad que busco alcanzar cada vez que me pongo a trabajar en algo nuevo.",
  },
  testimonials: {
    badge: "Testimonios",
    titleStart: "Comentarios",
    titleAccent: "invaluables",
    subtitle:
      "Lo que queda en la mente de mis excompañeros y clientes después de trabajar conmigo, desde distintos puntos de vista.",
    photoOf: "Foto de",
    items: [
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Programador Fullstack @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Programador Fullstack @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Programador Fullstack @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Programador Fullstack @ Uruz" },
    ],
  },
  marquee: { aria: "Tecnologías que uso" },
  cta: {
    titleStart: "¿Tienes un proyecto",
    titleAccent: "en mente?",
    titleEnd: "Hagámoslo realidad",
    text: "Estoy disponible para nuevos proyectos y colaboraciones. Cuéntame tu idea y la convertimos en un producto digital.",
    button: "Hablemos",
  },
  projectsHero: {
    badge: "Proyectos",
    titleStart: "Cosas que he",
    titleAccent: "construido",
    titleEnd: "y lanzado a producción",
    subtitle:
      "Una selección de aplicaciones web, plataformas y herramientas en las que he trabajado de principio a fin: diseño, desarrollo e infraestructura.",
  },
  projectsGrid: {
    aria: "Lista de proyectos",
    visit: "Visitar sitio",
    repo: "Ver repositorio",
    privateRepo: "Repositorio privado",
  },
  projectDetail: {
    back: "Volver a proyectos",
    visit: "Visitar sitio",
    repo: "Ver repositorio",
    privateRepo: "Repositorio privado",
  },
  story: {
    challengeLead: "El",
    challenge: "reto",
    solutionLead: "La",
    solution: "solución",
    resultLead: "El",
    result: "resultado",
    stack: "Tecnologías utilizadas",
  },
  about: {
    badge: "Sobre mí",
    titleStart: "Ingeniero en software que convierte",
    titleAccent: "ideas",
    titleEnd: "en productos reales",
    description:
      "Soy Saúl Sarabia, ingeniero en software egresado en 2025 de la Universidad Autónoma de Occidente y desarrollador full stack con dos años de experiencia construyendo aplicaciones web de principio a fin: desde el diseño de la interfaz y la lógica del servidor hasta la base de datos y el despliegue en la nube. Me apasiona escribir código limpio, cuidar el rendimiento y crear soluciones que resuelvan problemas concretos para las personas y los negocios.",
  },
  experience: {
    badge: "Experiencia",
    titleStart: "Empresas en las que",
    titleAccent: "he trabajado",
    items: [
      {
        company: "Uruz Envía y Recibe",
        role: "Desarrollador Full Stack",
        period: "Noviembre 2025 - presente",
        highlights: [
          "Diseñé e implementé un sistema con Google Maps y Google Fleet que redujo en 60% los kilómetros y tiempos de viaje, permitiendo +50 entregas diarias por chofer y aumentando en 25% la eficiencia de los procesos intervenidos.",
          "Desarrollé la aplicación móvil con seguimiento en tiempo real, escaneo de guías, navegación por voz, prueba de entrega (POD), cobro contra entrega (COD) y firma con coordenadas.",
          "Integré notificaciones en tiempo real a sucursales mediante webhooks y avisos automáticos por WhatsApp cuando el paquete del cliente es el siguiente en entregarse.",
          "Construí un panel analítico con indicadores de ventas, forecast, recursos humanos, inventarios y mapas de calor para apoyar la toma de decisiones.",
          "Creé el portal web con panel administrativo, 99% en Lighthouse SEO, consulta y cotización 90% más rápida y acceso protegido por whitelist de IPs.",
          "Desarrollé una app móvil con validación biométrica respaldada por una API en Python con detección de vida para prevenir suplantaciones.",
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
    ],
  },
  skills: {
    badge: "Habilidades",
    titleStart: "Niveles de",
    titleAccent: "habilidad",
    level: "Nivel",
    of: "de",
    groups: [
      {
        title: "Desarrollo Frontend",
        skills: [
          { name: "React", level: 5 },
          { name: "Next.js", level: 5 },
          { name: "JavaScript", level: 5 },
          { name: "Tailwind CSS", level: 4 },
          { name: "Angular", level: 3 },
        ],
      },
      {
        title: "Backend y bases de datos",
        skills: [
          { name: "Node.js", level: 5 },
          { name: "Python (Flask)", level: 4 },
          { name: "PostgreSQL", level: 4 },
          { name: "Java (Spring Boot)", level: 3 },
          { name: "C#", level: 4 },
          { name: "C++", level: 3 },
          { name: "MySQL", level: 3 },
        ],
      },
      {
        title: "Desarrollo móvil",
        skills: [
          { name: "Kotlin", level: 4 },
          { name: "Flutter", level: 3 },
        ],
      },
      {
        title: "Web y CMS",
        skills: [
          { name: "WordPress", level: 4 },
          { name: "PHP", level: 4 },
          { name: "SEO técnico", level: 4 },
          { name: "Google Analytics", level: 4 },
        ],
      },
      {
        title: "Infraestructura y herramientas",
        skills: [
          { name: "Git", level: 5 },
          { name: "Docker", level: 4 },
          { name: "Azure", level: 4 },
        ],
      },
    ],
  },
  contact: {
    badge: "Contacto",
    titleStart: "¿Tienes un proyecto",
    titleAccent: "en mente?",
    subtitleStart:
      "Cuéntame tu idea y te respondo lo antes posible. También puedes escribirme directamente a",
    subtitleEnd: ".",
    name: "Nombre",
    email: "Correo electrónico",
    subject: "Asunto",
    optional: "(opcional)",
    message: "Mensaje",
    trap: "No llenar",
    send: "Enviar mensaje",
    sending: "Enviando...",
    success: "¡Mensaje enviado! Te responderé muy pronto.",
    error:
      "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por correo.",
    errors: {
      name: "Escribe tu nombre.",
      email: "Escribe un correo válido.",
      message: "Cuéntame un poco más (mínimo 10 caracteres).",
    },
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  loading: "Loading content",
    notFound: {
    badge: "Error 404",
    titleStart: "This page",
    titleAccent: "doesn't exist",
    text: "The link may be broken or the page may have moved. Head back home or take a look at my projects.",
    home: "Back to home",
    projects: "View projects",
  },
  meta: {
    ogLocale: "en_US",
    jobTitle: "Full Stack Developer",
    breadcrumbHome: "Home",
    breadcrumbProjects: "Projects",
    home: {
      title: "Saúl Sarabia | Full Stack Developer",
      description:
        "Portfolio of Saúl Sarabia, full stack developer. Web projects, applications and custom-built solutions.",
    },
    projects: {
      title: "Projects",
      description:
        "Projects by Saúl Sarabia, full stack developer: web applications, platforms and tools built from start to finish.",
    },
    about: {
      title: "About me",
      description:
        "Meet Saúl Sarabia, software engineer and full stack developer: experience, way of working and the technologies he uses to build web products.",
    },
    contact: {
      title: "Contact",
      description:
        "Contact Saúl Sarabia, full stack developer. Tell me about your idea or project and I'll get back to you as soon as possible.",
    },
  },
  nav: {
    aria: "Main",
    home: "Home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    projects: "projects",
    about: "about me",
    contact: "contact",
    playlist: "playlist",
    cv: "CV",
    language: "Language",
  },
  footer: {
    aria: "Footer",
    rights: "All rights reserved.",
  },
  hero: {
    aria: "Home",
    srName: "Saúl Sarabia, ",
    imageAlt: "Cover of Saúl Sarabia's portfolio, full stack developer",
    tagline:
      "I build web apps, mobile apps and logistics systems from start to finish.",
    projects: "View projects",
    contact: "Contact",
  },
  projectsSection: {
    badge: "Projects",
    titleStart: "Featured",
    titleAccent: "projects",
    subtitle:
      "The level of quality I aim for every time I start working on something new.",
  },
  testimonials: {
    badge: "Testimonials",
    titleStart: "Invaluable",
    titleAccent: "feedback",
    subtitle:
      "What stays in the minds of my former colleagues and clients after working with me, from different points of view.",
    photoOf: "Photo of",
    items: [
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Full Stack Developer @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Full Stack Developer @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Full Stack Developer @ Uruz" },
      { quote: "Lorem Ipsum", name: "Saul Sarabia", role: "Full Stack Developer @ Uruz" },
    ],
  },
  marquee: { aria: "Technologies I use" },
  cta: {
    titleStart: "Got a project",
    titleAccent: "in mind?",
    titleEnd: "Let's make it happen",
    text: "I'm available for new projects and collaborations. Tell me your idea and we'll turn it into a digital product.",
    button: "Let's talk",
  },
  projectsHero: {
    badge: "Projects",
    titleStart: "Things I've",
    titleAccent: "built",
    titleEnd: "and shipped to production",
    subtitle:
      "A selection of web applications, platforms and tools I've worked on from start to finish: design, development and infrastructure.",
  },
  projectsGrid: {
    aria: "Project list",
    visit: "Visit site",
    repo: "View repository",
    privateRepo: "Private repository",
  },
  projectDetail: {
    back: "Back to projects",
    visit: "Visit site",
    repo: "View repository",
    privateRepo: "Private repository",
  },
  story: {
    challengeLead: "The",
    challenge: "challenge",
    solutionLead: "The",
    solution: "solution",
    resultLead: "The",
    result: "result",
    stack: "Technologies used",
  },
  about: {
    badge: "About me",
    titleStart: "Software engineer who turns",
    titleAccent: "ideas",
    titleEnd: "into real products",
    description:
      "I'm Saúl Sarabia, a software engineer who graduated in 2025 from Universidad Autónoma de Occidente and a full stack developer with two years of experience building web applications from start to finish: from interface design and server logic to the database and cloud deployment. I'm passionate about writing clean code, caring for performance and creating solutions that solve real problems for people and businesses.",
  },
  experience: {
    badge: "Experience",
    titleStart: "Companies I've",
    titleAccent: "worked at",
    items: [
      {
        company: "Uruz Envía y Recibe",
        role: "Full Stack Developer",
        period: "November 2025 - present",
        highlights: [
          "Designed and implemented a system with Google Maps and Google Fleet that cut kilometers and travel times by 60%, enabling 50+ daily deliveries per driver and increasing the efficiency of the improved processes by 25%.",
          "Developed the mobile app with real-time tracking, waybill scanning, voice navigation, proof of delivery (POD), cash on delivery (COD) and signature with coordinates.",
          "Integrated real-time notifications to branches via webhooks and automatic WhatsApp alerts when the customer's package is next in line for delivery.",
          "Built an analytics dashboard with sales, forecast, human resources and inventory indicators, plus heat maps, to support decision-making.",
          "Created the web portal with an admin panel, 99% on Lighthouse SEO, 90% faster lookups and quotes, and access protected by an IP whitelist.",
          "Developed a mobile app with biometric validation backed by a Python API with liveness detection to prevent impersonation.",
        ],
      },
      {
        company: "Grupo Quimia",
        role: "Software Developer",
        period: "January 2025 - November 2025",
        highlights: [
          "Developed the manageable web platform to centralize the project's digital presence and content.",
          "Built custom extensions to adapt features and internal workflows to the business's needs.",
          "Implemented automated newsletter sending, technical SEO optimization and Google Analytics to measure performance and reach.",
        ],
      },
      {
        company: "Uruz Envía y Recibe",
        role: "Intern",
        period: "August 2024 - December 2024",
        highlights: [
          "Built a RESTful API in Python (Flask) with PostgreSQL and WebSockets for real-time unit tracking.",
          "Documented the API endpoints to ease consumption, testing and integration with other modules.",
          "Developed a web interface with React, Node.js and Leaflet to automate the logging of unit entries and exits at branches.",
        ],
      },
    ],
  },
  skills: {
    badge: "Skills",
    titleStart: "Skill",
    titleAccent: "levels",
    level: "Level",
    of: "of",
    groups: [
      {
        title: "Frontend Development",
        skills: [
          { name: "React", level: 5 },
          { name: "Next.js", level: 5 },
          { name: "JavaScript", level: 5 },
          { name: "Tailwind CSS", level: 4 },
          { name: "Angular", level: 3 },
        ],
      },
      {
        title: "Backend and databases",
        skills: [
          { name: "Node.js", level: 5 },
          { name: "Python (Flask)", level: 4 },
          { name: "PostgreSQL", level: 4 },
          { name: "Java (Spring Boot)", level: 3 },
          { name: "C#", level: 4 },
          { name: "C++", level: 3 },
          { name: "MySQL", level: 3 },
        ],
      },
      {
        title: "Mobile development",
        skills: [
          { name: "Kotlin", level: 4 },
          { name: "Flutter", level: 3 },
        ],
      },
      {
        title: "Web and CMS",
        skills: [
          { name: "WordPress", level: 4 },
          { name: "PHP", level: 4 },
          { name: "Technical SEO", level: 4 },
          { name: "Google Analytics", level: 4 },
        ],
      },
      {
        title: "Infrastructure and tools",
        skills: [
          { name: "Git", level: 5 },
          { name: "Docker", level: 4 },
          { name: "Azure", level: 4 },
        ],
      },
    ],
  },
  contact: {
    badge: "Contact",
    titleStart: "Got a project",
    titleAccent: "in mind?",
    subtitleStart:
      "Tell me your idea and I'll get back to you as soon as possible. You can also write to me directly at",
    subtitleEnd: ".",
    name: "Name",
    email: "Email address",
    subject: "Subject",
    optional: "(optional)",
    message: "Message",
    trap: "Do not fill",
    send: "Send message",
    sending: "Sending...",
    success: "Message sent! I'll get back to you very soon.",
    error: "The message could not be sent. Please try again or email me.",
    errors: {
      name: "Enter your name.",
      email: "Enter a valid email address.",
      message: "Tell me a bit more (minimum 10 characters).",
    },
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };