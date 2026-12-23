/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Profile pictures
    remotePatterns: [{ protocol: "https", hostname: "img.clerk.com" }],
  },
};

export default nextConfig;
