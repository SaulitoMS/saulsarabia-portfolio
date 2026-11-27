import type { TechKey } from "./technologies";

export type Project = {
  slug: string;
  title: string;
  role: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  client: string;
  websiteUrl?: string;
  repoUrl?: string;
  challenge: string[];
  solution: string[];
  stack: TechKey[];
  result: string[];
};

export const projects: Project[] = [
  {
    slug: "prism-design-portfolio",
    title: "Prism Design Portfolio",
    role: "Web Developer",
    description:
      "Pushed the creative boundaries of Framer's layout animations to create a unique narrative experience.",
    image: "/images/projects/project-1.png",
    alt: "Captura del proyecto Prism Design Portfolio",
    tags: ["Framer", "React"],
    client: "Prism",
    websiteUrl: "https://example.com",
    repoUrl: "https://github.com/tu-usuario/prism-portfolio",
    challenge: [
      "El cliente, un diseñador gráfico reconocido por su trabajo impreso audaz y expresivo, necesitaba un portafolio digital que fuera todo menos una cuadrícula de imágenes estándar.",
      "El reto era doble: primero, el sitio debía ser una pieza de arte de diseño que reflejara su estilo vanguardista sin sacrificar la usabilidad. Segundo, había que construir un sistema que le permitiera actualizar su contenido visual, a menudo fuera de lo convencional, sin intervención de un desarrollador.",
    ],
    solution: [
      "Todo el sitio está construido sobre el CMS de Framer. Creé una colección de “Proyectos” con campos ricos para imágenes, videos incrustados, títulos y descripciones, de modo que el diseñador agrega trabajo nuevo duplicando un elemento y llenando su contenido, sin escribir código.",
      "Lo más satisfactorio a nivel técnico fue llevar Framer Motion (mediante code overrides) al límite para lograr transiciones de diseño personalizadas y fluidas entre páginas.",
    ],
    stack: ["framer", "react", "typescript"],
    result: [
      "El portafolio lanzado es más que un sitio web: es la encarnación digital del espíritu creativo del diseñador. Destaca entre un mar de portafolios minimalistas, generó mucho interés en la comunidad de diseño y derivó directamente en varias consultas de clientes de alto perfil.",
      "El cliente tiene ahora control creativo total para actualizar su sitio con trabajo nuevo, manteniéndolo como un portafolio vivo y en evolución.",
    ],
  },
  {
    slug: "proyecto-2",
    title: "Proyecto 2",
    role: "Full Stack Developer",
    description: "Descripción breve de tu segundo proyecto.",
    image: "/images/projects/project-2.png",
    alt: "Captura del proyecto 2",
    tags: ["Next.js", "PostgreSQL"],
    client: "Cliente 2",
    repoUrl: "https://github.com/tu-usuario/proyecto-2",
    challenge: ["Describe aquí el reto del proyecto 2."],
    solution: ["Describe aquí cómo lo resolviste."],
    stack: ["nextjs", "typescript", "postgresql"],
    result: ["Describe aquí el resultado obtenido."],
  },
  {
    slug: "proyecto-3",
    title: "Proyecto 3",
    role: "Full Stack Developer",
    description: "Descripción breve de tu tercer proyecto.",
    image: "/images/projects/project-3.png",
    alt: "Captura del proyecto 3",
    tags: ["Node.js", "Docker"],
    client: "Cliente 3",
    repoUrl: "https://github.com/tu-usuario/proyecto-3",
    challenge: ["Describe aquí el reto del proyecto 3."],
    solution: ["Describe aquí cómo lo resolviste."],
    stack: ["nodejs", "docker", "azure"],
    result: ["Describe aquí el resultado obtenido."],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}