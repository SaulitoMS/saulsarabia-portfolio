import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// clave del proyecto -> nombres posibles del icono en simple-icons (en orden de prioridad)
const icons = {
  python: ["python"],
  flask: ["flask"],
  javascript: ["javascript"],
  react: ["react"],
  nextjs: ["nextdotjs"],
  nodejs: ["nodedotjs"],
  kotlin: ["kotlin"],
  postgresql: ["postgresql"],
  tailwindcss: ["tailwindcss"],
  git: ["git"],
  docker: ["docker"],
  wordpress: ["wordpress"],
  php: ["php"],
  googleanalytics: ["googleanalytics"],
  flutter: ["flutter"],
  angular: ["angular"],
  java: ["openjdk", "java"],
  spring: ["springboot", "spring"],
  csharp: ["csharp"],
  cplusplus: ["cplusplus"],
  mysql: ["mysql"],
  azure: ["microsoftazure", "azure"],
  typescript: ["typescript"],
  electron: ["electron"],
  vitest: ["vitest"],
  githubactions: ["githubactions"],
  figma: ["figma"],
  googlemaps: ["googlemaps"],
  whatsapp: ["whatsapp"],
};

const source = join("node_modules", "simple-icons", "icons");
const target = join("public", "tech");
mkdirSync(target, { recursive: true });

for (const [key, slugs] of Object.entries(icons)) {
  const slug = slugs.find((s) => existsSync(join(source, `${s}.svg`)));
  if (!slug) {
    console.warn(`✗ ${key}: no se encontró (${slugs.join(", ")})`);
    continue;
  }
  copyFileSync(join(source, `${slug}.svg`), join(target, `${key}.svg`));
  console.log(`✓ ${key} (${slug})`);
}