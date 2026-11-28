# syntax=docker/dockerfile:1.7

# -----------------------------------------------------------------------------
# Stage 1 — build (Node solo dentro de la imagen; el host no necesita npm)
# -----------------------------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

# Dependencias primero (mejor cache de capas)
COPY package.json package-lock.json ./
RUN npm ci

# Fuentes + PDFs de soporte (prebuild sincroniza CV y carta a public/)
COPY scripts ./scripts
COPY public ./public
COPY src ./src
COPY babel.config.js vue.config.js ./
COPY 00soportes/CV/CVs ./00soportes/CV/CVs
COPY ["00soportes/CV/Carta de presentación", "00soportes/CV/Carta de presentación"]

# PUBLIC_PATH=/ para servir en la raíz del contenedor; override en compose/CI
ARG PUBLIC_PATH=/
ENV PUBLIC_PATH=${PUBLIC_PATH}

RUN npm run build

# -----------------------------------------------------------------------------
# Stage 2 — runtime mínimo (sin Node)
# -----------------------------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="cvpetrix2022" \
      org.opencontainers.image.description="Portfolio Vue estático servido con Nginx"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
