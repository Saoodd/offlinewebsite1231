/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A static-only build for previews: PREVIEW_EXPORT=1 npm run build
  ...(process.env.PREVIEW_EXPORT === "1" ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
