# 🚀 Guia Completo de Setup - TodoList App

Instruções passo a passo para setup, desenvolvimento, testes e deploy.

## 📋 Índice

1. [Setup Local](#setup-local)
2. [Setup com Docker](#setup-com-docker)
3. [Desenvolvimento](#desenvolvimento)
4. [Testes](#testes)
5. [Troubleshooting](#troubleshooting)
6. [Deploy](#deploy)

---

## Setup Local

### Pré-requisitos

- **Node.js**: v18.0.0 ou superior ([Download](https://nodejs.org/))
- **npm**: v9.0.0 ou superior (incluído no Node.js)
- **PostgreSQL**: v14+ ([Download](https://www.postgresql.org/download/))
- **Git**: ([Download](https://git-scm.com/))

### Verificar Instalação

```bash
node --version      # v18.x.x
npm --version       # v9.x.x
psql --version      # psql (PostgreSQL) 14.x
git --version       # git version 2.x.x
```

### Passo 1: Clonar Repositório

```bash
git clone https://github.com/seu-usuario/todolist-app.git
cd app
```

### Passo 2: Setup do Backend

```bash
cd backend

# 1. Instalar dependências
npm install

# 2. Copiar e configurar variáveis de ambiente
cp .env.example .env

# 3. Editar .env com credenciais do PostgreSQL
# DATABASE_URL=postgresql://usuario:senha@localhost:5432/todolist

# 4. Criar banco de dados PostgreSQL
createdb todolist

# 5. Executar migrações
npm run db:migrate

# 6. Seed do banco (dados de teste)
npm run db:seed

# 7. Iniciar servidor (deve ficar rodando)
npm run dev
```

Verificar se o servidor está rodando:
```bash
curl http://localhost:3000/health
# Esperado: {"status":"ok"}
```

### Passo 3: Setup do Frontend (em outro terminal)

```bash
cd frontend

# 1. Instalar dependências
npm install

# 2. Iniciar servidor Vite
npm run dev
```

Acesse: http://localhost:5173

### ✅ Verificar Setup

- [ ] Backend rodando em `http://localhost:3000`
- [ ] Frontend rodando em `http://localhost:5173`
- [ ] Banco de dados criado
- [ ] Dados de teste no banco
- [ ] Aplicação aberta e funcional

---

## Setup com Docker

### Pré-requisitos

- **Docker**: ([Download](https://www.docker.com/products/docker-desktop))
- **Docker Compose**: (incluído no Docker Desktop)

### Verificar Instalação

```bash
docker --version          # Docker version 20.x.x
docker-compose --version  # Docker Compose version 2.x.x
```

### Passo 1: Preparar Ambiente

```bash
cd app

# Copiar arquivo de exemplo para .env
cp backend/.env.example backend/.env

# Editar backend/.env (opcional, Docker Compose já possui defaults)
# DATABASE_URL=postgresql://postgres:postgres@postgres:5432/todolist
```

### Passo 2: Iniciar com Docker Compose

```bash
# Iniciar todos os serviços (postgres, backend, frontend)
docker-compose up -d

# Ver status dos serviços
docker-compose ps

# Ver logs
docker-compose logs -f

# Para um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Passo 3: Inicializar Banco de Dados

```bash
# Aplicar migrações
docker-compose exec backend npm run db:migrate

# Seed do banco
docker-compose exec backend npm run db:seed
```

### Passo 4: Acessar Aplicação

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Database**: localhost:5432

### ✅ Verificar Docker Setup

```bash
# Verificar status
docker-compose ps

# Verificar conectividade
curl http://localhost:3000/health
curl http://localhost:5173

# Verificar banco
docker-compose exec postgres psql -U postgres -d todolist -c "SELECT COUNT(*) FROM \"Tarefa\";"
```

### Parar Serviços

```bash
# Parar sem remover volumes
docker-compose down

# Parar e remover tudo (incluindo dados)
docker-compose down -v

# Reiniciar serviços
docker-compose restart
```

---

## Desenvolvimento

### Estrutura de Trabalho

#### Terminal 1: Backend

```bash
cd backend
npm run dev

# Saída esperada:
# > todo-list-backend@1.0.0 dev
# > nodemon --exec ts-node src/index.ts
# Server running on port 3000
```

#### Terminal 2: Frontend

```bash
cd frontend
npm run dev

# Saída esperada:
# > todo-list-frontend@1.0.0 dev
# > vite
#   ➜  Local:   http://localhost:5173/
#   ➜  Press h to show help
```

#### Terminal 3: Opcional - Prisma Studio

```bash
cd backend
npm run db:studio

# Abre em http://localhost:5555
```

### Workflow de Desenvolvimento

1. **Modificar código** (hot reload automático)
2. **Testar no navegador** (http://localhost:5173)
3. **Verificar logs** (Backend/Frontend termos)
4. **Rodar testes** (quando necessário)
5. **Fazer commit** (git)

### Exemplo: Adicionar Nova Feature

1. **Criar nova rota no backend**
```bash
# backend/src/routes/nova-rota.ts
# Adicionar em backend/src/index.ts
npm run test  # Testar
```

2. **Criar componente no frontend**
```bash
# frontend/src/components/NovoComponente.tsx
# Importar em frontend/src/App.tsx
npm run test  # Testar
```

3. **Testar integração**
```bash
# Verificar no navegador
# Fazer requisições via DevTools
```

---

## Testes

### Backend

#### Testes Unitários

```bash
cd backend

# Rodar todos os testes
npm run test

# Modo watch (reexecuta ao salvar)
npm run test:watch

# Com cobertura
npm run test:coverage

# Teste específico
npm run test -- tarafas.test.ts

# Parar no primeiro erro
npm run test -- --bail
```

#### Estrutura de Teste

```typescript
// backend/src/__tests__/routes/tarafas.test.ts

import request from 'supertest'
import { app } from '../../index'

describe('GET /api/tarafas', () => {
  it('deve retornar lista de tarefas', async () => {
    const response = await request(app).get('/api/tarafas')
    
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('dados')
    expect(Array.isArray(response.body.dados)).toBe(true)
  })
})
```

### Frontend

#### Testes Unitários

```bash
cd frontend

# Rodar todos os testes
npm run test

# Modo watch
npm run test:watch

# Interface visual
npm run test:ui

# Com cobertura
npm run test:coverage

# Teste específico
npm run test -- EntradaTarafa
```

#### Estrutura de Teste

```typescript
// frontend/src/__tests__/components/EntradaTarafa.test.tsx

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EntradaTarafa } from '../../components/EntradaTarafa'

describe('EntradaTarafa', () => {
  it('deve renderizar formulário', () => {
    render(<EntradaTarafa />)
    expect(screen.getByRole('button', { name: /criar/i })).toBeInTheDocument()
  })
})
```

#### Testes E2E

```bash
cd frontend

# Rodar testes Playwright
npm run e2e

# Interface visual
npm run e2e:ui

# Modo debug
npx playwright test --debug

# Gerar relatório HTML
npm run e2e
npx playwright show-report
```

#### Estrutura E2E

```typescript
// frontend/e2e/criar-tarefa.spec.ts

import { test, expect } from '@playwright/test'

test.describe('Criar Tarefa', () => {
  test('deve criar nova tarefa com sucesso', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    await page.fill('input[placeholder="Título"]', 'Nova Tarefa')
    await page.click('button:has-text("Criar")')
    
    await expect(page.locator('text=Nova Tarefa')).toBeVisible()
  })
})
```

### Cobertura de Testes

```bash
# Backend - mínimo 80%
cd backend && npm run test:coverage

# Frontend - mínimo 70%
cd frontend && npm run test:coverage

# Visualizar relatório
open coverage/lcov-report/index.html  # macOS
start coverage/lcov-report/index.html # Windows
xdg-open coverage/lcov-report/index.html # Linux
```

---

## Troubleshooting

### Problema: Porta 3000 já em uso

**Solução:**
```bash
# Encontrar processo usando porta 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Matar processo (substitua PID)
kill -9 PID  # macOS/Linux
taskkill /PID PID /F  # Windows

# Ou usar porta diferente
PORT=3001 npm run dev
```

### Problema: Banco de dados não conecta

**Solução:**
```bash
# Verificar credenciais .env
cat backend/.env | grep DATABASE_URL

# Verificar se PostgreSQL está rodando
# macOS
brew services list

# Testar conexão
psql -U postgres -d todolist

# Resetar banco
cd backend
npm run db:reset
npm run db:seed
```

### Problema: Módulos não encontrados

**Solução:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run db:migrate

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Problema: Hot reload não funciona

**Solução:**
```bash
# Reiniciar servidor
# Backend: Ctrl+C e npm run dev
# Frontend: Ctrl+C e npm run dev

# Ou limpar cache
cd backend && npm run build
cd frontend && npm run build
```

### Problema: Testes falhando

**Solução:**
```bash
# Rodar testes em modo verbose
npm run test -- --verbose

# Rodar teste específico
npm run test -- nome-arquivo.test.ts

# Debug de teste
npm run test -- --inspect-brk

# Limpar cache de testes
npm run test -- --clearCache
```

### Problema: Docker volumes não sincronizando

**Solução:**
```bash
# Verificar volumes
docker volume ls
docker volume inspect app_postgres_data

# Remover volume e recriar
docker-compose down -v
docker-compose up -d

# Resetar permissões (Linux)
sudo chown -R $USER:$USER app/
```

---

## Deploy

### Preparação para Produção

#### 1. Variáveis de Ambiente

**Backend (.env de produção):**
```env
DATABASE_URL=postgresql://prod-user:prod-password@prod-host:5432/todolist
PORT=3000
NODE_ENV=production
CORS_ORIGIN=https://seu-dominio.com
LOG_LEVEL=info
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://api.seu-dominio.com
VITE_DEBUG=false
```

#### 2. Build para Produção

```bash
# Backend
cd backend
npm run build
npm prune --production  # Remove devDependencies

# Frontend
cd frontend
npm run build
npm prune --production

# Arquivos prontos
# backend/dist/
# frontend/dist/
```

#### 3. Build Docker

```bash
# Backend
docker build -t seu-usuario/todolist-backend:1.0.0 ./backend

# Frontend
docker build -t seu-usuario/todolist-frontend:1.0.0 ./frontend

# Tag as latest
docker tag seu-usuario/todolist-backend:1.0.0 seu-usuario/todolist-backend:latest
docker tag seu-usuario/todolist-frontend:1.0.0 seu-usuario/todolist-frontend:latest

# Push para registry
docker push seu-usuario/todolist-backend:1.0.0
docker push seu-usuario/todolist-frontend:1.0.0
```

### Deploy em Plataformas

#### Railway.app

1. Conectar GitHub
2. Criar projetos para Backend e Frontend
3. Configurar variáveis de ambiente
4. Deploy automático

#### Vercel (Frontend)

```bash
npm i -g vercel
vercel --prod

# Configurar environment variables em dashboard
```

#### Heroku (Backend)

```bash
# Setup
heroku login
heroku create seu-app-backend

# Deploy
git push heroku main

# Variáveis
heroku config:set DATABASE_URL=...
heroku run npm run db:migrate
heroku run npm run db:seed
```

### Monitoramento

```bash
# Logs em produção
heroku logs --tail

# Métricas
# Configurar Sentry para error tracking
# Datadog para performance monitoring
# New Relic para APM
```

---

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/seu-usuario/todolist-app/issues)
- **Discussions**: [GitHub Discussions](https://github.com/seu-usuario/todolist-app/discussions)
- **Email**: seu-email@exemplo.com

## 📚 Documentação Adicional

- [Specification Completa](./.specify/specs/)
- [Plano de Implementação](./.specify/plans/)
- [Tarefas de Desenvolvimento](./.specify/tasks/)
- [Checklist de Qualidade](./.specify/checklists/)

---

**Última atualização**: Novembro 2025
