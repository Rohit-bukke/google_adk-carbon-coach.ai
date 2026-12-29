# Multi-stage Dockerfile for Carbon Coach frontend
#
# Build:  docker build -t carbon-coach-frontend .
# Run:    docker run -p 80:80 carbon-coach-frontend

# ---- Stage 1: Build ----
FROM node:22-alpine AS builder

ENV NODE_ENV=production \
    VITE_API_BASE_URL=http://localhost:8000

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY . .
RUN npm run build

# ---- Stage 2: Serve with nginx ----
FROM nginx:1.27-alpine AS runtime

RUN rm -rf /usr/share/nginx/html/*

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Health check for container orchestrators
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:80/health || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
