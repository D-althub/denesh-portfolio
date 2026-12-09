import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow LAN devices to preview the dev server (the Network URL)
  allowedDevOrigins: ["192.168.1.28", "localhost"],
};

export default nextConfig;
