import type { NextConfig } from 'next';
const config: NextConfig = { transpilePackages: ['@tmg/domain','@tmg/server','@tmg/contracts','@tmg/ui'], poweredByHeader: false };
export default config;
