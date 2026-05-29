/** @type {import('next').NextConfig} */

// On GitHub Pages a project site is served from /<repo>, so we build with a
// base path in CI (NEXT_PUBLIC_BASE_PATH). Locally it stays empty -> root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // static HTML export for GitHub Pages
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true }, // no server -> don't use the Image Optimization API
  reactStrictMode: true,
};

export default nextConfig;
