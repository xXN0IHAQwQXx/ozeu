// ... existin```mjs file="next.config.mjs"

const nextConfig = {
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/ozeu-platform' : '',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}
