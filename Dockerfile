FROM node:22-alpine

WORKDIR /app

<<<<<<< ours
<<<<<<< ours
# Prisma's native engines need OpenSSL in Alpine-based images. Prisma Client
# generation intentionally runs at container startup in compose.yaml, not during
# image build, so it uses the runtime DATABASE_URL and cannot break the build.
=======
# Prisma's native engines need OpenSSL in Alpine-based images.
>>>>>>> theirs
=======
# Prisma's native engines need OpenSSL in Alpine-based images.
>>>>>>> theirs
RUN apk add --no-cache libc6-compat openssl && corepack enable

COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/domain/package.json packages/domain/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --no-frozen-lockfile

<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
=======
=======
>>>>>>> theirs
=======
>>>>>>> theirs
=======
>>>>>>> theirs
# Fail the image build early if pnpm did not create the package-local binaries
# required by the runtime commands in compose.yaml.
RUN test -x packages/db/node_modules/.bin/prisma \
  && test -x apps/web/node_modules/.bin/next

<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
COPY . .

EXPOSE 3000
CMD ["pnpm", "dev"]
=======
=======
>>>>>>> theirs
COPY . .

# Generate the client and compile Next.js while the package-local pnpm links are
# guaranteed to be present. The URL is only needed to parse the Prisma schema;
# no database connection is made during these build steps.
RUN DATABASE_URL="postgresql://postgres:postgres@db:5432/vereins_tool?schema=public" \
  AUTH_SECRET="docker-build-only-secret" \
  pnpm --dir packages/db run prisma:generate \
  && pnpm --filter @vereins-tool/web build

EXPOSE 3000
CMD ["pnpm", "--filter", "@vereins-tool/web", "start"]
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
