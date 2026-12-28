import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exporta HTML/JS estático a ./out (lo que empaqueta la app de escritorio Tauri).
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
