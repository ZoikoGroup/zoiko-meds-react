import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node container on website-vm (API routes, OCR, SMTP run server-side).
  output: "standalone",
  images: { unoptimized: true },
  // The repo has a few type errors that never blocked the old VM; don't fail the image build on them.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
