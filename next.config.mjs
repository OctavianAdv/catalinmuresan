/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export static: `npm run build` generează folderul `out/` care se urcă pe orice hosting.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
