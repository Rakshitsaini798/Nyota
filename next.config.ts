import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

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
