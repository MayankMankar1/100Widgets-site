import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes plain files to `out/`, which Cloudflare Pages (or any
 * static host) serves as-is. No server to run or pay for.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
