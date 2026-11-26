/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aplicație Node.js de sine stătătoare: `npm run deploy` construiește folderul deploy/
  output: "standalone",
  // folder de build alternativ (ex. NEXT_DIST_DIR=.next-test), util când un server rulează deja din .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: {
    // imaginile încărcate din admin trec prin server actions
    serverActions: { bodySizeLimit: "30mb" },
  },
  async redirects() {
    return [{ source: "/", destination: "/ro", permanent: false }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    }];
  },
};

export default nextConfig;
