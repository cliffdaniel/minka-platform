# API image for the publisher: the last stages of runkay-backend/Dockerfile (prod-deps and runner), with
# the code already compiled by build-release.sh. The beta server has 1 GB of memory and cannot compile it.
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

FROM base AS prod-deps
COPY workspace/ ./
RUN npm ci --omit=dev && npm cache clean --force && mkdir -p runkay-backend/node_modules

FROM base AS runner
ENV NODE_ENV=production NPM_CONFIG_UPDATE_NOTIFIER=false
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nestjs
RUN apk add --no-cache fontconfig font-dejavu
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=prod-deps /app/package.json ./package.json
COPY workspace/packages/rules/package.json ./packages/rules/package.json
COPY compiled/rules ./packages/rules/dist
COPY --from=prod-deps /app/runkay-backend/node_modules ./runkay-backend/node_modules
COPY workspace/runkay-backend/package.json ./runkay-backend/package.json
COPY compiled/backend ./runkay-backend/dist
RUN mkdir -p /app/storage && chown nestjs:nodejs /app/storage
WORKDIR /app/runkay-backend
USER nestjs
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4000)+'/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "dist/main.js"]
