import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",          // when visiting root
        destination: "/index.html", // go to your static HTML
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

