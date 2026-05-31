import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Liara requires standalone output; set it ourselves so the value is correct
  // regardless of Liara's "setting standalone" build step.
  output: "standalone",
  // better-sqlite3 is a native Node addon — keep it out of the RSC/Route-handler
  // bundle so it's loaded via native require (and traced into standalone output).
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
