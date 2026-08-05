FROM node:22-alpine

WORKDIR /app

# Prisma's native engines need OpenSSL in Alpine-based images. The DATABASE_URL
# is a build-time placeholder so `prisma generate` can validate the schema; the
# runtime value is provided by compose.yaml or .env.
RUN apk add --no-cache libc6-compat openssl && corepack enable
ENV DATABASE_URL="postgresql://postgres:postgres@localhost:5432/vereins_tool?schema=public"

COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/domain/package.json packages/domain/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --no-frozen-lockfile

COPY . .
RUN pnpm --filter @vereins-tool/db prisma:generate

EXPOSE 3000
CMD ["pnpm", "dev"]
