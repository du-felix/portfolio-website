import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: the whole site is prerendered to files, so it can be
  // hosted anywhere and every crawler gets complete markup with no JS.
  output: "export",
  // There's a stray lockfile further up the filesystem; pin the root here so
  // Next doesn't infer the wrong workspace.
  outputFileTracingRoot: __dirname,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
