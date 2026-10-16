import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind 4 works with Turbopack out of the box via @import "tailwindcss"
  // in globals.css — no custom loader rule needed.
};

export default nextConfig;
