import path from "node:path";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  // Keep the live dev server's generated chunks separate from production builds.
  distDir: process.env.NEXT_DIST_DIR || (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
  // pin the project root (a stray lockfile in a parent folder confuses Next)
  outputFileTracingRoot: path.join(__dirname),
  // Keep the language alternates in the initial document head.
  htmlLimitedBots: /.*/,
});

export default nextConfig;
