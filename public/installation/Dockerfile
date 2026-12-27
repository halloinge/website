FROM node:20-bookworm-slim AS deviceapp-builder

WORKDIR /app/deviceapp

COPY deviceapp/package*.json ./

RUN npm ci --legacy-peer-deps --unsafe-perm \
 && npm cache clean --force

COPY deviceapp/ ./

RUN npm run build \
 && npm prune --omit=dev --legacy-peer-deps \
 && npm cache clean --force

FROM node:20-bookworm-slim

ENV NODE_ENV=production
ENV OPENAI_ANALYSIS_MODEL=gpt-5.4
ENV OPENAI_PACKAGE_MODEL=gpt-5.4
ENV ENABLE_WIFI_CONTROL=false
ENV YOLO_URL=http://127.0.0.1:8000

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    libgl1 \
    libportaudio2 \
    libglib2.0-0 \
 && apt-get clean \
 && rm -rf /var/lib/apt/lists/*

COPY yolo/requirements.txt /app/yolo/requirements.txt
RUN python3 -m pip install --no-cache-dir --break-system-packages --upgrade pip \
 && python3 -m pip install --no-cache-dir --break-system-packages --index-url https://download.pytorch.org/whl/cpu torch torchvision \
 && python3 -m pip install --no-cache-dir --break-system-packages --extra-index-url https://download.pytorch.org/whl/cpu -r /app/yolo/requirements.txt

COPY yolo/ /app/yolo/
RUN python3 /app/yolo/download_mediapipe_models.py

WORKDIR /app/deviceapp

COPY --from=deviceapp-builder /app/deviceapp/package.json /app/deviceapp/package-lock.json ./
COPY --from=deviceapp-builder /app/deviceapp/node_modules ./node_modules
COPY --from=deviceapp-builder /app/deviceapp/dist ./dist
COPY --from=deviceapp-builder /app/deviceapp/server-dist ./server-dist

COPY deviceapp/start-fly-single.sh /app/start-fly-single.sh
RUN chmod +x /app/start-fly-single.sh

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=210s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/healthz').then((response) => { if (!response.ok) process.exit(1); }).catch(() => process.exit(1))"

CMD ["/bin/bash", "/app/start-fly-single.sh"]
