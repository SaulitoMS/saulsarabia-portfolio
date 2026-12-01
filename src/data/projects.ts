import type { TechKey } from "./technologies";
import type { Locale } from "@/i18n/config";
import { projectsEn } from "./projects.en";

export type Project = {
  slug: string;
  title: string;
  role: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  websiteUrl?: string;
  repoUrl?: string;
  challenge: string[];
  solution: string[];
  stack: TechKey[];
  result: string[];
};

export const projects: Project[] = [
  {
    slug: "sonda",
    title: "Sonda",
    role: "Programador Fullstack",
    description:
      "Aplicación de escritorio ligera para probar y gestionar servicios web (APIs), diseñada como una alternativa más rápida, intuitiva y con funciones ampliadas frente a herramientas tradicionales como Postman.",
    image: "/images/projects/project-1.jpg",
    alt: "Captura del proyecto Sonda",
    tags: ["Electron", "React", "TypeScript"],
    repoUrl: "https://github.com/SaulitoMS/sonda",
    challenge: [
      "Al trabajar con APIs en el día a día, herramientas tradicionales como Postman comenzaron a imponer fricciones por el cobro de funcionalidades clave, la dependencia de cuentas en la nube y el bloqueo de capacidades que antes resultaban mucho más abiertas para el flujo de trabajo del desarrollador. Ante ese panorama, me propuse construir Sonda: un cliente de APIs local-first y sin necesidad de inicio de sesión, donde las peticiones viven como archivos legibles versionables en Git, los secretos se protegen en el keychain del sistema y el desarrollador conserva el control total de su entorno.",
      "El reto principal fue ir más allá de replicar una petición HTTP básica, integrando desde el diseño funcionalidades que suelen quedarse fragmentadas o detrás de planes de pago—como la generación de colecciones desde Swagger/OpenAPI, la validación automática de respuestas y cuerpos contra el schema, el mocking, las pruebas de carga o fuzzing y la ejecución automatizada tanto desde la interfaz como desde la terminal o un pipeline de CI, todo manteniendo una arquitectura limpia, rápida y probada."
    ],
    solution: [
      "Para hacerlo realidad, elegí Electron acompañado de React y TypeScript, logrando una aplicación de escritorio multiplataforma compatible tanto con Windows como con macOS con un enfoque local-first sin cuentas ni telemetría en la nube. Estructuré el proyecto separando el renderer en React, el proceso principal de Node/Electron para el acceso a disco, red y cifrado en el keychain del sistema, un módulo compartido sin dependencias de Electron para lógica pura y una CLI para ejecutar colecciones en terminal y pipelines de CI.",
      "Sobre esa base construí importación desde Swagger/OpenAPI (y otros formatos), validación automática de schemas en peticiones y respuestas, scripts pre-request y post-response, monitoreo, mocks, snapshots, pruebas de rendimiento y fuzzing, respaldando la lógica crítica con Vitest y un flujo de integración continua con GitHub Actions.",
    ],
    stack: ["electron", "react", "typescript", "nodejs", "vitest", "githubactions"],
    result: [
      "El proyecto dio como resultado Sonda, una herramienta de escritorio local-first y multiplataforma —con instaladores para Windows y macOS (tanto Apple Silicon como Intel)— que permite probar, validar y automatizar APIs sin depender de cuentas en la nube ni planes de pago restrictivos. Los usuarios pueden trabajar con peticiones almacenadas como archivos legibles versionables en Git, proteger sus credenciales en el keychain del sistema y aprovechar un conjunto amplio de capacidades que abarcan desde peticiones HTTP, GraphQL, WebSockets y SSE, distintos esquemas de autenticación e inspección de respuestas, hasta validación de schemas OpenAPI, servidores mock, fuzzing, snapshots, pruebas de rendimiento y ejecución por CLI en flujos de CI.",
      "A nivel de calidad y confiabilidad, la base del proyecto quedó respaldada por más de 800 pruebas ejecutadas con Vitest y verificaciones automáticas de linting, tipado y tests en GitHub Actions en cada push y pull request. En conjunto, el resultado es una alternativa sólida, extensible y lista para integrarse en flujos de desarrollo reales, con documentación clara y código abierto bajo licencia MIT.",
    ],
  },
  {
    slug: "uruz-landingpage",
    title: "Uruz Landingpage",
    role: "Programador Fullstack",
    description: "Sitio web principal de Uruz Envía y Recibe, diseñado para que los clientes coticen envíos, rastreen sus paquetes al instante y conozcan los servicios de la empresa, con un panel interno seguro para gestionar la información.",
    image: "/images/projects/project-2.jpg",
    alt: "Captura del proyecto Uruz Landing Page",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    websiteUrl: "https://uruz.com.mx/",
    challenge: ["El objetivo principal fue recuperar el control total de la presencia digital de la empresa mediante el desarrollo de un sitio web propio desde cero, ya que la plataforma anterior dependía de terceros y no contábamos con acceso a su código fuente. En estrecha colaboración con el equipo de mercadotecnia, se buscó proyectar una imagen renovada y dotar al área de autonomía operativa mediante un panel de administración propio, eliminando la dependencia de desarrollo para actualizaciones de contenido cotidiano. ",
      "A nivel operativo y comercial, el mayor desafío técnico fue optimizar drásticamente dos herramientas críticas —el rastreo de guías y el cotizador de envíos— sin tener acceso al código del sistema central externo. Para lograrlo, se levantaron los requerimientos de negocio desde cero para estructurar nuevas consultas y validaciones de cobertura, reduciendo tiempos de búsqueda que anteriormente superaban los 45 segundos y ofreciendo una experiencia mucho más ágil y confiable. Finalmente, el proyecto incluyó el aprovisionamiento de infraestructura propia, configurando el servidor de despliegue y su certificado de seguridad SSL para garantizar disponibilidad y confianza de extremo a extremo."
    ],
    solution: ["Para resolverlo, comencé analizando distintas alternativas de frameworks web y elegí Next.js acompañado de TypeScript, priorizando el rendimiento, la escalabilidad y las ventajas clave en SEO que el proyecto necesitaba; asimismo, implementé PostgreSQL como base de datos para almacenar y gestionar de forma segura las configuraciones y contenidos editables desde el panel administrativo. En paralelo, trabajé de la mano con el equipo de mercadotecnia comenzando por definir la arquitectura y estructura de la página. Una vez establecida la base, trasladamos el diseño a Figma y mantuvimos dailys constantes para revisar avances, validar flujos y proponer mejoras tanto visuales como estructurales sobre la marcha. ",
      "En el apartado de consultas y cotizaciones, analizamos y desciframos las views existentes para entender cómo operaban los datos y, a partir de ello, construir consultas optimizadas y validaciones más precisas que resolvieran el problema de raíz. Finalmente, evaluamos distintas opciones de servidores para el despliegue y revisamos alternativas y costos de certificados SSL para asegurar que la plataforma quedara lista, estable y protegida para producción."
    ],
    stack: ["nextjs", "typescript", "postgresql", "figma"],
    result: ["El proyecto dio como resultado una plataforma web propia, moderna y totalmente responsive, adaptada a los distintos dispositivos desde los que acceden los usuarios y respaldada por una calificación de 99% en SEO. La renovación visual y estructural permitió proyectar una imagen más sólida y atractiva para captar clientes, mientras que el panel administrativo brindó al equipo de mercadotecnia la libertad de gestionar contenidos sin fricción. ",
      "En el plano operativo, la optimización de consultas y validaciones transformó por completo la experiencia de uso: tanto el rastreo de guías como el cálculo de cotizaciones pasaron a resolverse en menos de un segundo, dentro de una interfaz mucho más intuitiva y ágil. Finalmente, el sitio quedó desplegado en producción sobre un servidor con altos estándares de seguridad y protegido con certificado SSL, asegurando estabilidad, confidencialidad y disponibilidad continua."
    ],
  },
  {
    slug: "checador-de-asistencias",
    title: "Checador de Asistencias",
    role: "Programador Fullstack",
    description: "Aplicación móvil para el registro de asistencia laboral, creada a raíz de la nueva Ley Federal del Trabajo en México para facilitar el control de entradas y salidas de forma ágil y ordenada.",
    image: "/images/projects/project-3.jpg",
    alt: "Captura del proyecto Checador de Asistencias",
    tags: ["Python", "PostgreSQL"],
    challenge: ["A raíz de la nueva Ley Federal del Trabajo en México, surgió la necesidad de contar con un control de asistencia confiable, claro y adaptable a la operación real de la empresa. Uno de los principales retos técnicos fue desarrollar el algoritmo de reconocimiento facial para validar la identidad de cada colaborador de forma ágil y segura, evitando suplantaciones y funcionando bien en escenarios cotidianos de uso.",
      "A la par, el reto operativo estuvo en manejar horarios altamente cambiantes y rotativos, ya que conviven perfiles muy distintos —como choferes en ruta, personal de puestos y áreas administrativas— con jornadas, turnos y movimientos variables que un esquema rígido no lograría resolver sin fricciones."
    ],
    solution: ["Para resolverlo, analicé distintas opciones para implementar el reconocimiento facial y terminé desarrollándolo en Python, incorporando un flujo de registro donde se le pide al usuario completar pruebas de vida —como mover la cabeza a los lados siguiendo las indicaciones de la aplicación— para evitar suplantaciones de identidad, como intentar registrar asistencia con una fotografía estática.", 
      "Para dar certeza sobre el lugar desde donde se realiza cada registro y validar si el colaborador se encuentra en la empresa o en su punto de trabajo asignado, integramos la captura de ubicación en cada evento clave: entrada, salida a comer y salida de la jornada. Asimismo, diseñamos reglas flexibles para adaptarse a horarios rotativos, propuse notificaciones oportunas para recordar a los colaboradores realizar sus registros a tiempo y centralizamos toda la información —perfiles biométricos, registros, ubicaciones y turnos— en PostgreSQL, asegurando integridad, trazabilidad y consultas confiables para la operación."],
    stack: ["python", "postgresql"],
    result: ["El proyecto dio como resultado una aplicación de control de asistencias robusta, confiable y adaptada a las exigencias legales y operativas de la empresa. Gracias a la combinación de reconocimiento facial con pruebas de vida y validaciones de seguridad reforzadas, se logró erradicar la suplantación de identidad, bloqueando intentos de registro mediante fotografías o imágenes estáticas, así como el uso de aplicaciones para falsear la ubicación GPS o alteraciones manuales en la hora del dispositivo.",
      "De esta manera, la empresa cuenta hoy con trazabilidad exacta de la ubicación y el horario real en cada registro —adaptándose sin fricciones a turnos fijos y rotativos—, respaldada por una base de datos centralizada en PostgreSQL y un flujo ágil que aporta certeza tanto al área administrativa como a los colaboradores en campo."
    ],
  },
  {
    slug: "quimia-landingpage",
    title: "Quimia Landingpage",
    role: "Programador Fullstack",
    description: "Sitio web corporativo de Grupo Quimia, empresa de agroinsumos, renovado con motivo de su 30 aniversario para modernizar su imagen visual y ampliar su alcance hacia nuevos clientes.",
    image: "/images/projects/project-5.jpg",
    alt: "Captura del proyecto Quimia Landing Page",
    tags: ["WordPress", "PHP"],
    websiteUrl: "https://quimia.com.mx/",
    challenge: ["Con motivo de su 30 aniversario, Grupo Quimia buscaba renovar su presencia digital para proyectar una imagen más sólida y llegar a nuevos clientes. El reto principal radicó en replantear por completo la arquitectura y estructuración del sitio web, ya que la versión anterior se limitaba únicamente a mostrar un catálogo básico de productos sin comunicar la trayectoria, identidad ni alcance de la compañía.",
      "Para cubrir esta evolución institucional y comercial, era necesario integrar en una misma plataforma su historia y quiénes son como empresa, su cobertura geográfica, un catálogo de productos mejor organizado, un blog de noticias sobre eventos corporativos y un sistema de newsletter automatizado. Todo esto debía construirse sobre WordPress, garantizando que el equipo interno pudiera administrar y actualizar cada sección de manera sencilla y autónoma."
    ],
    solution: ["Para resolverlo, desarrollé la plataforma sobre WordPress con plugins a medida en PHP, apostando por una estructuración profunda y ordenada debido al gran volumen de contenido que implicaba el proyecto—tanto en cantidad de secciones y páginas como en recursos multimedia. Trabajé de cerca con el equipo de mercadotecnia para definir la organización de cada apartado y materializar la propuesta visual en Figma, cuidando que la navegación se mantuviera clara y coherente pese a la amplitud de información.", 
      "A partir de ese diseño, construí bloques y funcionalidades personalizadas para integrar el catálogo de productos, la historia y cobertura de la empresa, el blog de eventos y el envío automatizado de newsletters, complementándolo con SEO técnico y Google Analytics para medir el alcance y el comportamiento de los visitantes. Así logramos una plataforma administrable, visualmente sólida y lista para acompañar el 30 aniversario de la compañía."],
    stack: ["wordpress", "php", "figma", "googleanalytics"],
    result: ["El proyecto dio como resultado una plataforma web bien estructurada y acorde al 30 aniversario de la empresa, que integra su historia institucional, un catálogo de productos organizado por categorías, elementos visuales de su cobertura y los datos de contacto de sus proveedores en una navegación clara y accesible.",
      "Además, la combinación de una buena arquitectura de contenidos, optimización de SEO técnico y seguimiento con Google Analytics permitió alcanzar una calificación del 90% en SEO, brindando a Grupo Quimia una presencia digital sólida, administrable y preparada para atraer a más clientes."
    ],
  },
  {
    slug: "ruteo-inteligente-de-uruz",
    title: "Ruteo Inteligente de Uruz",
    role: "Programador Fullstack",
    description: "Sistema de ruteo inteligente para Uruz, diseñado para enrutar guías y calcular las mejores rutas de entrega con Google Maps, optimizando tiempos de traslado, consumo de diésel y eficiencia operativa.",
    image: "/images/projects/project-4.jpg",
    alt: "Captura del proyecto Ruteo Inteligente de Uruz",
    tags: ["Next.js", "Kotlin", "Google Maps"],
    challenge: ["Construir un sistema de ruteo inteligente implicó primero comprender a fondo cómo opera el ruteo logístico en la práctica y cómo funciona la geocodificación para transformar direcciones en coordenadas precisas. Uno de los puntos más sensibles fue lidiar con la calidad de los datos que maneja la empresa —direcciones incompletas, inconsistencias o formatos variables—, lo cual complica directamente la eficiencia y precisión al convertirlas en coordenadas en mapas y puede provocar desvíos o puntos mal ubicados si no se trata adecuadamente.",
      "A ello se sumó la complejidad operativa de soportar todo el ciclo en campo sobre una misma ruta: seguimiento en vivo de las unidades con viaje activo, entregas y recolectas a domicilio, escaneo de guías, prueba de entrega (POD), cobro contra entrega (COD), guías de retorno y demás eventos operativos sin perder trazabilidad ni fluidez en la ejecución diaria."
    ],
    solution: ["Para abordar este escenario, propuse desarrollar una plataforma web en Next.js con TypeScript, respaldada por PostgreSQL como base de datos central para gestionar rutas, guías, unidades y eventos operativos, con acceso autenticado para el personal de ruteo. El diseño planteado abarca desde la carga de guías y recolectas pendientes por ciudad o sucursal, hasta la generación de un preruteo sujeto a autorización previa y la asignación de unidad y chofer mediante Google Routes, distribuyendo grandes volúmenes de envío entre múltiples camiones a través de clústeres automáticos.", 
      "Como parte de la propuesta operativa, se definió acotar un proceso que anteriormente tomaba alrededor de 8 pasos para generar un viaje de entrega o recolecta a domicilio a unos pocos pasos mucho más ágiles, incorporando escaneo previo de guías antes de salir a ruta, geocercas para el cierre automático de viajes al regresar al almacén, un mapa en tiempo real para monitorear las unidades y alertas dentro de la propia plataforma web para el enrutador.",
      "De forma complementaria, la arquitectura contempla una aplicación móvil para el chofer donde reciba sus viajes ruteados con el trazo ordenado por cercanía de direcciones, permitiendo escanear guías en campo, capturar fotografías de evidencia (POD) y consultar montos de cobro contra entrega (COD), además de integrar notificaciones automáticas por WhatsApp al cliente final para avisarle cuando su guía va en camino."
    ],
    stack: ["nextjs", "typescript", "postgresql", "kotlin", "googlemaps", "whatsapp"],
    result: ["El proyecto dio como resultado un ecosistema completo de ruteo inteligente y operación en campo que transformó la planeación y ejecución logística de Uruz. Desde la plataforma web en Next.js respaldada por PostgreSQL, los coordinadores logran generar rutas optimizadas con Google Routes, supervisar en tiempo real las unidades en el mapa, automatizar el cierre de viajes mediante geocercas y mantener informados a los clientes finales mediante notificaciones automáticas por WhatsApp cuando su guía va en camino, reduciendo drásticamente el tiempo y los pasos necesarios para despachar cada jornada.",
      "Por su parte, la aplicación móvil del chofer integra navegación nativa con Google Maps dentro de la misma interfaz, incluyendo asistente de voz paso a paso y recálculo dinámico de ruta ante tráfico, accidentes o desvíos. De esta forma, el operador sigue sus guías ordenadas de manera óptima por cercanía, realiza escaneos y cobros contra entrega (COD) con total trazabilidad y respalda automáticamente las fotografías de evidencia (POD) en OneDrive, optimizando tiempos de traslado, consumo de diésel y control operativo de principio a fin."
    ],
  },
  {
    slug: "rastreo-y-telemetria-de-unidades",
    title: "Rastreo y Telemetría de Unidades",
    role: "Programador Fullstack",
    description: "Sistema web de rastreo y telemetría vehicular en tiempo real, diseñado para monitorear el recorrido de las unidades en ruta y automatizar el registro preciso de los tiempos de llegada y salida en cada sucursal.",
    image: "/images/projects/project-6.jpg",
    alt: "Captura del proyecto Rastreo y Telemetría de Unidades",
    tags: ["Python", "React", "PostgreSQL"],
    challenge: ["El principal reto del proyecto consistió en unificar información proveniente de dos proveedores de GPS distintos al mismo tiempo, bajo condiciones muy diferentes. Por un lado, el segundo proveedor ya contaba con una API lista para consumirse; pero el primero no ofrecía una API propia, por lo que fue necesario analizar la estructura exacta del JSON que enviaban sus equipos para diseñar un esquema y levantar una API receptora expuesta mediante un DDNS, capturar esos datos en PostgreSQL y mostrarlos junto con la otra fuente dentro de una misma plataforma.",
      "A esta integración heterogénea se sumó la necesidad de consolidar el seguimiento en tiempo real de las unidades y registrar con precisión sus llegadas y salidas en cada sucursal, evitando vacíos de información o inconsistencias entre ambos proveedores."
    ],
    solution: ["Tras evaluar alternativas, se decidió desarrollar una API en Python con Flask, montada sobre un DDNS para contar con un punto de acceso estable donde recibir todo el flujo de telemetría enviado por el proveedor —incluyendo coordenadas, odómetro, nivel de combustible y demás métricas— y almacenar el historial y estado actual en PostgreSQL. Sobre esa base se construyó una plataforma web con React y Node.js para visualizar las unidades en ruta en tiempo real y consolidar el seguimiento operativo.", 
      "Además, se configuraron geocercas estratégicas en puntos clave de la ciudad donde opera la sucursal para alertar cuando una unidad entra al perímetro y permitir que el equipo de almacén se anticipe y prepare la recepción, reduciendo tiempos muertos. También se implementaron geocercas en el almacén para registrar la llegada y la lógica de validación para detectar de forma confiable cuándo la unidad abandona la geocerca y marcar su salida.",
    ],
    stack: ["python", "flask", "postgresql", "react", "nodejs"],
    result: ["El proyecto dio como resultado una plataforma centralizada de monitoreo en tiempo real que logró unificar ambos proveedores de GPS en una sola vista operativa, eliminando la dependencia de múltiples portales externos y asegurando disponibilidad continua mediante la API receptora alojada en DDNS y respaldada por PostgreSQL. Además, a partir de toda la telemetría recibida de cada vehículo, se desarrollaron dashboards interactivos con KPIs clave para analizar el rendimiento de las unidades y respaldar la toma de decisiones operativas.",
      "Con la automatización de geocercas en accesos de ciudad y almacenes, el equipo operativo pasó a contar con registros exactos y sin intervención manual de los tiempos de llegada y salida en cada sucursal, además de alertas tempranas que permiten preparar las maniobras de recepción con anticipación y reducir los tiempos muertos en patio."
    ],
  },
];

export function getProjects(locale: Locale): Project[] {
  if (locale === "es") return projects;
  return projects.map((project) => ({
    ...project,
    ...projectsEn[project.slug],
  }));
}

export function getProject(slug: string, locale: Locale = "es") {
  return getProjects(locale).find((project) => project.slug === slug);
}