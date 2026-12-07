import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pin the project root (a stray lockfile in a parent folder confuses Next)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
