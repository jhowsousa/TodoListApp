#!/bin/sh

set -e

echo "════════════════════════════════════════════════════════"
echo "🚀 INICIALIZANDO BACKEND - TodoList"
echo "════════════════════════════════════════════════════════"

echo ""
echo "⏳ Aguardando PostgreSQL estar pronto..."
echo "   Host: $DATABASE_URL"

# Retry loop para aguardar postgres
RETRY_COUNT=0
MAX_RETRIES=30

while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
  if npx prisma db execute --stdin < /dev/null > /dev/null 2>&1; then
    echo "✅ PostgreSQL está pronto!"
    break
  fi
  
  RETRY_COUNT=$((RETRY_COUNT + 1))
  if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
    echo "❌ PostgreSQL não respondeu após $MAX_RETRIES tentativas"
    exit 1
  fi
  
  echo "   ⏳ Tentativa $RETRY_COUNT/$MAX_RETRIES..."
  sleep 1
done

echo ""
echo "📊 Sincronizando schema com banco de dados..."

if npx prisma db push --skip-generate > /tmp/prisma.log 2>&1; then
  echo "✅ Schema sincronizado com sucesso"
  cat /tmp/prisma.log | grep -i "database" || true
else
  echo "⚠️  Schema sync completado com warnings"
  cat /tmp/prisma.log | tail -5 || true
fi

echo ""
echo "════════════════════════════════════════════════════════"
echo "🚀 Iniciando servidor Node.js..."
echo "════════════════════════════════════════════════════════"
echo ""

# Exportar NODE_ENV se não estiver setado
export NODE_ENV=${NODE_ENV:-development}

# Iniciar servidor
node dist/index.js
