import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The MVP homepage is a single static page (public/home.html): lightning, smoke and the "Make a wish" form.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/home.html' }],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
