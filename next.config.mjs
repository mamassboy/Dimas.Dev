import { createRequire } from "node:module";

const resolve = createRequire(import.meta.url).resolve;
const optional = [
  "gsap", "gsap/ScrollTrigger",
  "@fontsource-variable/space-grotesk/latin.css",
  "@fontsource/ibm-plex-mono/latin-400.css",
  "@fontsource/ibm-plex-mono/latin-500.css",
];
const missing = optional.filter(id => {
  try { resolve(id); return false; } catch { return true; }
});

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  experimental: { cpus: 2 },
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_GSAP: String(!missing.some(id => id.startsWith("gsap"))),
    NEXT_PUBLIC_DISPLAY_FONT: String(!missing.some(id => id.includes("space-grotesk"))),
  },
  webpack(config) {
    // Keep the local preview available with an incomplete offline npm cache.
    for (const id of missing) config.resolve.alias[id + "$"] = false;
    return config;
  },
};
export default config;
