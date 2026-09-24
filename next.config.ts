import type { NextConfig } from 'next';
const config: NextConfig = { trailingSlash: true, images: { unoptimized: true }, devIndicators: false, serverExternalPackages:['@electric-sql/pglite','pg'], distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next' };
export default config;
