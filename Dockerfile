FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Fumadocs detects Next.js from its config during postinstall.
COPY package.json package-lock.json source.config.ts next.config.mjs ./
COPY content ./content
RUN npm ci --no-audit --no-fund
COPY app ./app
COPY lib ./lib
COPY locales ./locales
COPY public ./public
COPY postcss.config.mjs proxy.ts tsconfig.json ./
RUN npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
ENV HALLO_INGE_USB_DIR=/downloads HALLO_INGE_ANDROID_DIR=/downloads HALLO_INGE_USB_SETUP=legacy
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=6s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/',{signal:AbortSignal.timeout(4500)}).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["node", "server.js"]
