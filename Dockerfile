FROM node:22-alpine

WORKDIR /app

# Prisma's native engines need OpenSSL in Alpine-based images. Prisma Client
# generation intentionally runs at container startup in compose.yaml, not during
# image build, so it uses the runtime DATABASE_URL and cannot break the build.
RUN apk add --no-cache libc6-compat openssl && corepack enable

COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/domain/package.json packages/domain/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --no-frozen-lockfile

COPY . .

EXPOSE 3000
CMD ["pnpm", "dev"]
