import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import pkg from "./package.json";

// Build stamp, read back at /version.json and in the X-App-Version header.
// Not shown anywhere on the site.
function git(cmd: string): string {
  try {
    return execSync(`git ${cmd}`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}
const commit = git("rev-parse --short HEAD") || "unknown";
const dirty = git("status --porcelain") !== "";
const APP_VERSION = `${pkg.version}+${commit}${dirty ? "-dirty" : ""}`;
const APP_BUILT_AT = new Date().toISOString();

const nextConfig: NextConfig = {
  env: {
    APP_VERSION,
    APP_COMMIT: commit,
    APP_DIRTY: String(dirty),
    APP_BUILT_AT,
  },
  /* config options here */
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-App-Version", value: APP_VERSION }],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(file|globe|next|vercel|window).svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
