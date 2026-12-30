import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : `pnpm build` génère le dossier out/
  output: "export",
  // Chaque page devient dossier/index.html (hébergement de fichiers simple)
  trailingSlash: true,
  // L'optimisation d'images à la volée n'existe pas en export statique
  images: { unoptimized: true },
};

export default nextConfig;
