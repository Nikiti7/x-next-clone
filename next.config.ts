import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.Next_PUBLIC_API_URL,
  },
  images: {
    domains: ["fakestoreapi.com"],
  },
};

export default nextConfig;
