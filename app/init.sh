#!/bin/bash

# Script para inicializar banco de dados e aplicação

echo "🚀 Parando containers..."
docker-compose down -v

echo "🚀 Iniciando banco de dados..."
docker-compose up -d postgres

echo "⏳ Aguardando PostgreSQL ficar pronto..."
sleep 10

echo "📊 Sincronizando schema Prisma..."
docker-compose exec -T backend npx prisma db push

echo "🌱 Seeding banco de dados..."
docker-compose exec -T backend npx ts-node prisma/seed.ts

echo "🚀 Iniciando todos os serviços..."
docker-compose up -d

echo "✅ Aplicação iniciada! Acesse: http://localhost:5173"
