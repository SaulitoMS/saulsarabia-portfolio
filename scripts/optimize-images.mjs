import sharp from "sharp";
import { readdir, rm } from "node:fs/promises";
import path from "node:path";

const projectsDir = "public/images/projects";

for (const file of (await readdir(projectsDir)).filter((f) => f.endsWith(".png"))) {
  const src = path.join(projectsDir, file);
  await sharp(src)
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(src.replace(/\.png$/, ".jpg"));
  await rm(src);
}

await sharp("public/images/hero.png")
  .resize({ width: 2400 })
  .webp({ quality: 85, alphaQuality: 90 })
  .toFile("public/images/hero.webp");

await rm("public/images/hero.png");
await rm("public/images/hero.jpg", { force: true });