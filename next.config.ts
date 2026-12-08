import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets test builds use their own folder, so they never clash with `npm run dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // pin the project root (a stray lockfile in a parent folder confuses Next)
  outputFileTracingRoot: path.join(__dirname),
  // Keep the language alternates in the initial document head.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
