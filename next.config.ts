import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { planned } from "./content/planned";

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
  // Pages still to be built show "Coming soon" at their own address. Any other address is a real 404.
  rewrites: async () => Object.keys(planned).map((path) => ({ source: `/${path}`, destination: `/coming-soon/${path}` })),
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
