/** Static output keeps the public site deployable on GitHub Pages. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // app/global-not-found.jsx renders the 404 page outside the root layout, so the lab
  // styles it imports do not also load on /study/ (which uses the CoralMind styles).
  experimental: { globalNotFound: true },
};
export default nextConfig;
