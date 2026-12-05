import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

/* Content-Security-Policy.
   - 'unsafe-inline' scripts are needed by Next.js bootstrap scripts.
   - 'unsafe-eval' is dev-only (Turbopack HMR).
   - When a payments/shop backend is connected, add its script, frame and
     connect origins here (and nothing broader). */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isProd ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    // The old chooser flow lived at /home; the homepage is now /.
    return [{ source: '/home', destination: '/', permanent: true }];
  },
};

export default nextConfig;
