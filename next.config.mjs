/** Pure static frontend configuration. Zero database, zero backend server. */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
