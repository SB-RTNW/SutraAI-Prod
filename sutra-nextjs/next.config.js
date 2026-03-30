/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fix: use remotePatterns instead of deprecated domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },

  // Fix: set turbopack root to silence workspace warning
  turbopack: {
    root: __dirname,
  },

  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },

  async headers() {
    const securityHeaders = [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=self, microphone=(), geolocation=(), payment=()' },
    ]
    return [{ source: '/(.*)', headers: securityHeaders }]
  },

  async redirects() {
    if (process.env.NODE_ENV !== 'production') return []
    return [
      {
        source: '/(.*)',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'http' }],
        destination: 'https://your-domain.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
