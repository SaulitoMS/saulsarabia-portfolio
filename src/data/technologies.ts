export const techCatalog = {
  nextjs: { name: "Next.js", color: "#ffffff" },
  react: { name: "React", color: "#61dafb" },
  typescript: { name: "TypeScript", color: "#3178c6" },
  nodejs: { name: "Node.js", color: "#5fa04e" },
  postgresql: { name: "PostgreSQL", color: "#4f8cc9" },
  python: { name: "Python", color: "#ffd43b" },
  cplusplus: { name: "C++", color: "#4a9be0" },
  csharp: { name: "C#", color: "#a179dc" },
  docker: { name: "Docker", color: "#2496ed" },
  azure: { name: "Azure", color: "#0089d6" },
  framer: { name: "Framer", color: "#0099ff" },
} as const satisfies Record<string, { name: string; color: string }>;

export type TechKey = keyof typeof techCatalog;

export const marqueeTechs: TechKey[] = [
  "nextjs",
  "react",
  "typescript",
  "nodejs",
  "postgresql",
  "python",
  "cplusplus",
  "csharp",
  "docker",
  "azure",
];