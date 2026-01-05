import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "www.gammasweep.com",
    },
  ],
},
 typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
