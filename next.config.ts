import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.43.149', '10.137.228.149', '0.0.0.0', 'localhost'],
  devIndicators: false,
};

export default nextConfig;
