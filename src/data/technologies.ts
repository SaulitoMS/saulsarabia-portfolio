export const techCatalog = {
  // Uso diario
  python: { name: "Python", color: "#3776ab" },
  flask: { name: "Flask", color: "#ffffff" },
  javascript: { name: "JavaScript", color: "#f7df1e" },
  react: { name: "React", color: "#61dafb" },
  nextjs: { name: "Next.js", color: "#ffffff" },
  nodejs: { name: "Node.js", color: "#5fa04e" },
  kotlin: { name: "Kotlin", color: "#7f52ff" },
  postgresql: { name: "PostgreSQL", color: "#4169e1" },
  tailwindcss: { name: "Tailwind CSS", color: "#06b6d4" },
  git: { name: "Git", color: "#f05032" },
  docker: { name: "Docker", color: "#2496ed" },
  // Web y CMS
  wordpress: { name: "WordPress", color: "#21759b" },
  php: { name: "PHP", color: "#777bb4" },
  googleanalytics: { name: "Google Analytics", color: "#e37400" },
  // Adicional
  flutter: { name: "Flutter", color: "#54c5f8" },
  angular: { name: "Angular", color: "#dd0031" },
  java: { name: "Java", color: "#ed8b00" },
  spring: { name: "Spring Boot", color: "#6db33f" },
  csharp: { name: "C#", color: "#512bd4" },
  cplusplus: { name: "C++", color: "#00599c" },
  mysql: { name: "MySQL", color: "#4479a1" },
  azure: { name: "Azure", color: "#0078d4" },
  // Usadas en proyectos
  typescript: { name: "TypeScript", color: "#3178c6" },
  electron: { name: "Electron", color: "#9feaf9" },
  vitest: { name: "Vitest", color: "#729b1b" },
  githubactions: { name: "GitHub Actions", color: "#2088ff" },
  figma: { name: "Figma", color: "#f24e1e" },
  googlemaps: { name: "Google Maps", color: "#4285f4" },
  whatsapp: { name: "WhatsApp", color: "#25d366" },
} as const satisfies Record<string, { name: string; color: string }>;

export type TechKey = keyof typeof techCatalog;

// Marquesina: lo que aparece en tu CV
export const marqueeTechs: TechKey[] = [
  "python",
  "javascript",
  "react",
  "nextjs",
  "nodejs",
  "kotlin",
  "postgresql",
  "tailwindcss",
  "git",
  "docker",
  "wordpress",
  "php",
  "flutter",
  "angular",
  "java",
  "spring",
  "csharp",
  "cplusplus",
  "mysql",
  "azure",
];