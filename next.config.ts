import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to the "out" folder,
  // which Jenkins uploads to the web server.
  output: "export",

  // Static export cannot use Next's image optimizer.
  images: { unoptimized: true },

  devIndicators: false,

  /**
   * REMOVED for static hosting (kept here for reference):
   *
   * serverExternalPackages: ["tesseract.js"],
   *   Only applies to server-side code. A static export has no server, so any
   *   feature that runs tesseract.js OCR on a request will not work.
   *
   * async redirects() { ... }
   *   Not supported with output: "export". These redirects are now handled by
   *   the web server (Caddy) instead:
   *     /login, /dashboard, /register, /create-account -> the app URL
   *     /support       -> /contact
   *     /black-friday  -> /black-friday-landing-page
   */
};

export default nextConfig;
