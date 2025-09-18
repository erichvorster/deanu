import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Help Next.js pick the correct workspace root (multiple lockfiles detected)
  outputFileTracingRoot: root,
};

export default nextConfig;
