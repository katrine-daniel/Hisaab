import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // Only migrate/seed need a database; `prisma generate` works without one.
    url: process.env.DATABASE_URL ?? '',
  },
});
