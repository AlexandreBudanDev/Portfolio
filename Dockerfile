# syntax=docker/dockerfile:1
# Production image: static build served by an unprivileged Caddy.

# 1. Static build
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

# 2. Web server
FROM caddy:2-alpine
# Port 8080 needs no privilege. The copy drops the binary's file capability, which would prevent it from
# starting under `cap_drop: ALL`.
RUN cp /usr/bin/caddy /tmp/caddy && mv /tmp/caddy /usr/bin/caddy
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER 65534:65534
EXPOSE 8080
