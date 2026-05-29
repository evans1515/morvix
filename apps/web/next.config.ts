import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Désactive Turbopack — incompatible avec framer-motion v11/v12
  // Webpack standard = compilation stable et rapide
  images: {
    remotePatterns: [],
  },
}

export default nextConfig