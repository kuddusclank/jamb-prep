import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

if (
  process.env.NODE_ENV === "development" ||
  process.env.NEXT_BUILD_MODE === "ssr"
) {
  initOpenNextCloudflareForDev();
}

const isDev = process.env.NODE_ENV === "development";
const isSsrBuild = process.env.NEXT_BUILD_MODE === "ssr";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  ...(isDev || isSsrBuild ? {} : { output: "export" }),
  turbopack: {
    root: process.cwd(),
    rules: {
      "globals.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  webpack(config) {
    config.module.rules.push({ test: /[\/]src[\/]app[\/]globals\.css$/, enforce: 'pre', use: [{loader: `${process.cwd()}/scripts/tailwind-webpack-loader.cjs`}] });
    return config;
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // experimental: {
  //   agentUpgrade: "security",
  // },
};

export default nextConfig;
