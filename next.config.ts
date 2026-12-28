import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { gone } from "./content/occasions";

// Lets a phone on the same Wi-Fi open the development site by this computer's own address
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((i) => i?.family === "IPv4" && !i.internal)
  .map((i) => i!.address);

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ownAddresses,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  // Not for ever: they may come back at their old addresses
  redirects: async () => [
    { source: `/occasions/:slug(${gone.occasions.join("|")})`, destination: "/occasions", permanent: false },
    { source: `/templates/:slug(${gone.templates.join("|")})`, destination: "/occasions", permanent: false },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
