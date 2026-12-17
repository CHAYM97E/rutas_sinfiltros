
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,

  // Dos layouts raíz (español y /en/): la 404 global vive en app/global-not-found.tsx
  experimental: {
    globalNotFound: true,
  },

  turbopack: {
    root: process.cwd(),
  },

  typescript: {
    // Keep builds strict so we don’t ship hidden type/runtime issues.
    ignoreBuildErrors: false,
  },

  images: {
    unoptimized: true,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

export default nextConfig
