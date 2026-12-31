/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    cpus: 1,
    agentUpgrade: "security",
  },
};

export default nextConfig;
