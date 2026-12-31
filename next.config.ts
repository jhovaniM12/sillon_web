import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  redirects() {
    return [{ source: "/", destination: "/agenda", permanent: false }];
  },
  async rewrites() {
    const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
    if (!base) return [];
    // Same-origin requests also work with Spring installations without CORS.
    return ["", "/disponibilidad", "/reservas"].map((suffix) => {
      const source = "/api/publico/salones/:slug" + suffix;
      return { source, destination: base + source };
    });
  },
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
