/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/work/casper-studios",
        destination: "/work/ode",
        permanent: true,
      },
    ];
  },
  reactCompiler: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async rewrites() {
    return [
      {
        source: "/tiktok/s/:token",
        destination: "https://good-ptarmigan-752.convex.site/slides/:token",
      },
    ];
  },
};

export default nextConfig;
