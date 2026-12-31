/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api',
    RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  },
  images: {
    domains: [
      'localhost',
      'images.unsplash.com',
      'lh3.googleusercontent.com',
      'api.unsplash.com',
      'commons.wikimedia.org',
      'images.pexels.com',
      'cdn.pixabay.com',
    ],
  },
}

module.exports = nextConfig
