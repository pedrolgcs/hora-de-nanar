FROM node:24-alpine AS base

RUN corepack enable

# ---------------------------------------------------------
#     DEPS
# ---------------------------------------------------------

FROM base AS deps
WORKDIR /app

RUN apk add --no-cache python3 make g++

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install --frozen-lockfile

# ---------------------------------------------------------
#     PROD DEPS
# ---------------------------------------------------------

FROM base AS prod-deps
WORKDIR /app

RUN apk add --no-cache python3 make g++

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install --frozen-lockfile --prod

# ---------------------------------------------------------
#     BUILDER
# ---------------------------------------------------------

FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY . .

RUN pnpm run build

# ---------------------------------------------------------
#     RUNNER
# ---------------------------------------------------------

FROM base AS runner
WORKDIR /app

ENV PORT=3333

RUN apk add --no-cache tini curl && \
    addgroup -g 1001 -S nodejs && \
    adduser -u 1001 -S appuser -G nodejs && \
    mkdir -p /app && \
    chown -R appuser:nodejs /app

COPY --from=prod-deps --chown=appuser:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:nodejs /app/dist ./dist
COPY --from=builder --chown=appuser:nodejs /app/package.json ./
COPY --from=builder --chown=appuser:nodejs /app/public ./public

USER appuser

EXPOSE ${PORT}

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/infra/http/server.js"]