import type { NextConfig } from 'next';

// O site é publicado no GitHub Pages em /new-portfolio.
// Para publicar na raiz de um domínio (ex.: Vercel), rode com BASE_PATH="".
const basePath = process.env.BASE_PATH ?? '/new-portfolio';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
