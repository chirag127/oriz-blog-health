import type { NextConfig } from 'next';

// Served by the oriz-blog-health Worker with assets.base_path "/blog/health" (wrangler.jsonc).
// basePath puts every page and every /_next/ asset under that folder, so no postbuild move is needed.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/blog/health',
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react', 'recharts'],
  },
};

export default nextConfig;
