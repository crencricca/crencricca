/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => [{ source: '/resume', destination: '/', permanent: true }],
  // Stops `next dev` from writing an AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
