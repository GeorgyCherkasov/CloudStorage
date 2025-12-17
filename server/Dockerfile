FROM node:22-bookworm

WORKDIR /app

# Установите netcat-openbsd (пакет, содержащий nc)
RUN apt-get update && apt-get install -y openssl netcat-openbsd && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate

COPY . .
RUN npm run build

COPY start.sh .
RUN chmod +x start.sh

CMD ["./start.sh"]