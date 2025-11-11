/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Hide the bottom-right "N" dev overlay
  devIndicators: {
    buildActivity: false,
  },

  // ✅ Ensure Turbopack’s dev overlay is disabled
  experimental: {
    turbo: {
      rules: {},
    },
  },
};

export default nextConfig;
