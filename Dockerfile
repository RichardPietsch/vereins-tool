FROM node:22-alpine

WORKDIR /app

# Prisma's native engines need OpenSSL in Alpine-based images.
RUN apk add --no-cache libc6-compat openssl && corepack enable

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/domain/package.json packages/domain/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --frozen-lockfile

COPY . .

# Generate Prisma and compile Next.js while all workspace dependencies are
# present. These values are build-only and do not connect to the database.
RUN DATABASE_URL="postgresql://postgres:postgres@db:5432/vereins_tool?schema=public" \
  AUTH_SECRET="docker-build-only-secret" \
  pnpm --dir packages/db run prisma:generate \
  && pnpm --filter @vereins-tool/web build

EXPOSE 3000
CMD ["pnpm", "--filter", "@vereins-tool/web", "start"]
