FROM node:22-alpine AS build

WORKDIR /app

COPY pnpm-lock.yaml .
COPY package.json .

RUN corepack enable && pnpm i --frozen-lockfile

COPY vite.config.ts .
COPY vite-env.d.ts .
COPY index.html .
COPY postcss.config.js .
COPY tailwind.config.js .
COPY tsconfig.json .
COPY src ./src

RUN pnpm run build

FROM nginx:1.26-alpine

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist /usr/share/nginx/html/

RUN chown -R 101:101 /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

RUN mkdir -p /var/cache/nginx /var/log/nginx /var/run && \
    chown -R 101:101 /var/cache/nginx /var/log/nginx /var/run && \
    chmod -R 755 /var/cache/nginx /var/log/nginx /var/run

USER nginx

COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

ENTRYPOINT ["nginx", "-g", "daemon off;"]