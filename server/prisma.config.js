// prisma.config.ts
import type { PrismaConfig } from 'prisma';

const config: PrismaConfig = {
  seed: 'node prisma/seed.js',
  // schema: './prisma/schema.prisma' // optional, default is used
};

export default config;