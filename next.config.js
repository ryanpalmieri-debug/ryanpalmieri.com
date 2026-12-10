/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'images.unsplash.com',
      'cdn.sanity.io',
    ],
  },
  async redirects() {
    // About now lives on the homepage.
    return [{ source: '/about', destination: '/#about', permanent: true }]
  },
}

module.exports = nextConfig
