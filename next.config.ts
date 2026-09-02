import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { redirects } from "./lib/redirects";

// This project sits under a parent dir that also carries a package-lock.json, so
// Next otherwise infers the wrong workspace root and warns on every dev boot.
// Pin the root to this project so file tracing (and Turbopack) resolve here.
const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
