/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ✅ Performance: تفعيل SWC Minification (أسرع من Terser)
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    serverComponentsExternalPackages: ["gsap"],
  },
  images: {
    domains: ["localhost", "127.0.0.1", "img.youtube.com", "i.ytimg.com", "admin.pcfyemen.org"],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "86",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "86",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
      // ✅ Performance: Frappe backend images
      {
        protocol: "https",
        hostname: "admin.pcfyemen.org",
        pathname: "/**",
      },
    ],
    // ✅ Performance: AVIF أصغر حجماً من WebP
    formats: ["image/avif", "image/webp"],
    // ✅ Performance: Cache للصور 3600 ثانية (1 ساعة)
    minimumCacheTTL: 3600,
    // ✅ Performance: Device sizes optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // ✅ Performance: Gzip/Brotli compression
  compress: true,
};

export default nextConfig;
