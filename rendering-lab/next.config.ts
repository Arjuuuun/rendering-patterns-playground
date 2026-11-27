import type { NextConfig } from "next";

// LESSON: Disable Strict Mode so the client render is not deliberately repeated.
const config: NextConfig = { reactStrictMode: false };
export default config;
