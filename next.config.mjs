/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets src/app/global-not-found.js serve the 404 page for URLs that match no route (the site has two root layouts).
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      { source: '/trip-plans/surat-local', destination: '/surat', permanent: true },
      { source: '/gu/trip-plans/surat-local', destination: '/gu/surat', permanent: true },
      { source: '/trip-plans/surat-saputara', destination: '/trip-plans', permanent: true },
      { source: '/gu/trip-plans/surat-saputara', destination: '/gu/trip-plans', permanent: true },
      { source: '/trip-plans/surat-dang', destination: '/trip-plans', permanent: true },
      { source: '/gu/trip-plans/surat-dang', destination: '/gu/trip-plans', permanent: true },
      { source: '/trip-plans/surat-tithal', destination: '/trip-plans', permanent: true },
      { source: '/gu/trip-plans/surat-tithal', destination: '/gu/trip-plans', permanent: true },
      { source: '/trip-plans/surat-wilson-hills', destination: '/trip-plans', permanent: true },
      { source: '/gu/trip-plans/surat-wilson-hills', destination: '/gu/trip-plans', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
