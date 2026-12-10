# syntax=docker/dockerfile:1

# ---- build ----
FROM node:24-alpine AS build
WORKDIR /app

# Build-time public config. Vite inlines VITE_* at build time, so these must be
# supplied here rather than at runtime.
ARG VITE_APP_NAME="React Vite Template"
ARG VITE_API_URL="http://localhost:3000"
ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_API_URL=$VITE_API_URL

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

# ---- serve ----
FROM nginx:1.29-alpine AS runtime
ENV PORT=8080
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
# nginx:alpine's entrypoint runs envsubst over /etc/nginx/templates, so ${PORT} resolves.
