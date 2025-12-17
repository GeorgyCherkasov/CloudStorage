#!/bin/sh
# Ждем, пока база данных станет доступна
echo "Waiting for database to be ready..."
until nc -z postgres 5432; do
  sleep 2
done

echo "Database is ready! Applying migrations..."
# Применяем миграции из папки prisma/migrations
npx prisma migrate deploy

echo "Starting server..."
node dist/index.js