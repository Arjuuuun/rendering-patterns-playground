import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // LESSON: Classic route segment options require Cache Components to be off.
  cacheComponents: false,
  reactStrictMode: false,
};

export default nextConfig;
