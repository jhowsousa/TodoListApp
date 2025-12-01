# Backend - TodoList API

Servidor REST desenvolvido com Express.js, TypeScript, PostgreSQL e Prisma.

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env

# Executar migrações do banco
npm run db:migrate

# Seed do banco (dados de teste)
npm run db:seed

# Iniciar em desenvolvimento
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📋 Scripts

```bash
npm run dev              # Modo desenvolvimento (com nodemon)
npm run build            # Build para produção
npm run start            # Executar versão compilada
npm run test             # Rodar testes Jest
npm run test:watch       # Testes em modo watch
npm run test:coverage    # Testes com cobertura
npm run lint             # ESLint
npm run format           # Prettier
npm run db:migrate       # Prisma db push
npm run db:seed          # Executar seed.ts
npm run db:studio        # Abrir Prisma Studio
npm run db:reset         # Reset completo do banco
```

## 🔧 Configuração

### Variáveis de Ambiente (.env)

```env
# Banco de dados
DATABASE_URL=postgresql://user:password@localhost:5432/todolist

# Servidor
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173

# Logging
LOG_LEVEL=debug
```

## 📚 Estrutura

```
src/
├── index.ts              # Entrada da aplicação
├── routes/
│   └── tarafas.ts        # Endpoints de tarefas
├── schemas/
│   └── tarafas.ts        # Validação com Zod
├── middleware/
│   └── errorHandler.ts   # Error handling
├── models/               # Tipos TypeScript
└── __tests__/
    └── routes/
        └── tarafas.test.ts

prisma/
├── schema.prisma         # Schema do banco
└── seed.ts              # Dados iniciais
```

## 🔌 API Endpoints

### Tarefas (CRUD)

```
GET    /api/tarafas              # Listar (com filtros)
GET    /api/tarafas/:id          # Obter por ID
POST   /api/tarafas              # Criar
PUT    /api/tarafas/:id          # Atualizar
PATCH  /api/tarafas/:id/concluir # Marcar como concluída
DELETE /api/tarafas/:id          # Excluir
```

### Filtros Disponíveis

```bash
GET /api/tarafas?status=ABERTA&prioridade=ALTA&pagina=1&limite=10

# Query Parameters:
# - status: ABERTA, CONCLUIDA, ARQUIVADA
# - prioridade: ALTA, MEDIA, BAIXA
# - categoria: string
# - busca: string (título ou descrição)
# - pagina: 1 (padrão)
# - limite: 10 (padrão, máx 100)
```

## 📝 Exemplo de Requisições

### Criar Tarefa

```bash
curl -X POST http://localhost:3000/api/tarafas \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Comprar mantimentos",
    "descricao": "Leite, pão, ovos",
    "prioridade": "MEDIA",
    "categoria": "Pessoal",
    "dataVencimento": "2025-12-31T23:59:59Z"
  }'
```

### Listar com Filtros

```bash
curl "http://localhost:3000/api/tarafas?status=ABERTA&prioridade=ALTA&pagina=1&limite=10"
```

### Marcar como Concluída

```bash
curl -X PATCH http://localhost:3000/api/tarafas/uuid-da-tarefa/concluir
```

### Atualizar Tarefa

```bash
curl -X PUT http://localhost:3000/api/tarafas/uuid-da-tarefa \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Novo título",
    "prioridade": "ALTA"
  }'
```

## 🧪 Testes

```bash
# Rodar todos os testes
npm run test

# Modo watch
npm run test:watch

# Com cobertura
npm run test:coverage

# Teste específico
npm run test -- tarafas.test.ts
```

## 📊 Modelo de Dados

### Usuario
```typescript
{
  id: string (UUID)
  email: string
  nome: string
  criadoEm: DateTime
  atualizadoEm: DateTime
  tarafas: Tarefa[]
}
```

### Tarefa
```typescript
{
  id: string (UUID)
  usuarioId: string
  titulo: string
  descricao: string
  status: 'ABERTA' | 'CONCLUIDA' | 'ARQUIVADA'
  prioridade: 'ALTA' | 'MEDIA' | 'BAIXA'
  categoria: string
  dataVencimento: DateTime?
  padraoRecorrencia: 'NENHUM' | 'DIARIO' | 'SEMANAL' | 'MENSAL'
  etiquetas: string[]
  criadoEm: DateTime
  atualizadoEm: DateTime
  concluidoEm: DateTime?
}
```

## 🔐 Error Handling

Todos os erros seguem este formato:

```json
{
  "sucesso": false,
  "erro": {
    "codigo": "VALIDATION_ERROR",
    "mensagem": "Descrição do erro",
    "detalhes": {}
  },
  "statusCode": 400
}
```

### Códigos de Erro

- `VALIDATION_ERROR` (400) - Falha na validação
- `NOT_FOUND` (404) - Recurso não encontrado
- `UNAUTHORIZED` (401) - Não autorizado
- `CONFLICT` (409) - Conflito de dados
- `INTERNAL_SERVER_ERROR` (500) - Erro interno

## 🐳 Docker

```bash
# Build
docker build -t todolist-backend .

# Run
docker run -p 3000:3000 \
  -e DATABASE_URL=postgresql://... \
  todolist-backend

# Com Docker Compose
docker-compose up backend
```

## 🔄 Prisma Studio

Gerenciar dados visualmente:

```bash
npm run db:studio
```

Abre em `http://localhost:5555`

## 📈 Logging

```bash
# Definir nível de log
LOG_LEVEL=debug npm run dev
LOG_LEVEL=error npm run dev
LOG_LEVEL=info npm run dev
```

## 🚨 Troubleshooting

### Banco de dados não conecta
```bash
# Verificar DATABASE_URL em .env
# Garantir que PostgreSQL está rodando
# Checar credenciais
```

### Porta 3000 já em uso
```bash
# Mudar porta em .env
PORT=3001 npm run dev
```

### Migrações falhando
```bash
# Reset completo
npm run db:reset
npm run db:seed
```

## 📖 Referências

- [Express.js Docs](https://expressjs.com/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Zod Docs](https://zod.dev/)
- [Jest Docs](https://jestjs.io/)

## 🤝 Contribuindo

1. Crie uma branch para sua feature
2. Faça suas mudanças
3. Rode os testes: `npm run test`
4. Verifique o lint: `npm run lint`
5. Formate o código: `npm run format`
6. Faça commit e push

---

**Desenvolvido com ❤️ usando Express.js, TypeScript e Prisma**
