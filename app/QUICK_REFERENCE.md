# ⚡ Quick Reference - Comandos Essenciais

## 🚀 Setup Rápido (5 minutos)

### Opção 1: Local Setup
```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev

# Frontend (novo terminal)
cd frontend
npm install
npm run dev

# Acesso
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
```

### Opção 2: Docker Compose
```bash
cd app
docker-compose up -d
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:seed

# Acesso
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
# Database Studio: npm run db:studio (http://localhost:5555)
```

---

## 📋 Comandos Comuns

### Backend
```bash
cd backend

# Desenvolvimento
npm run dev                    # Start com nodemon
npm run build                  # Build para produção
npm run start                  # Run compilado

# Testes
npm run test                   # Rodar testes
npm run test:watch             # Modo watch
npm run test:coverage          # Com cobertura

# Banco de dados
npm run db:migrate             # Aplicar migrations
npm run db:seed                # Seed com dados teste
npm run db:studio              # Abrir Prisma Studio
npm run db:reset               # Reset completo

# Código
npm run lint                   # ESLint
npm run format                 # Prettier
npm run build                  # TypeScript build
```

### Frontend
```bash
cd frontend

# Desenvolvimento
npm run dev                    # Start Vite
npm run build                  # Build produção
npm run preview                # Preview build

# Testes
npm run test                   # Vitest
npm run test:watch             # Modo watch
npm run test:coverage          # Com cobertura
npm run test:ui                # Interface visual
npm run e2e                    # Playwright
npm run e2e:ui                 # Playwright UI

# Código
npm run lint                   # ESLint
npm run format                 # Prettier
```

### Docker
```bash
# Serviços
docker-compose up -d           # Iniciar
docker-compose down            # Parar
docker-compose down -v         # Parar + remover volumes
docker-compose restart         # Reiniciar
docker-compose logs -f         # Ver logs
docker-compose logs -f backend # Logs backend
docker-compose ps              # Status

# Executar comando em container
docker-compose exec backend npm run test
docker-compose exec frontend npm run build

# Build images
docker build -t todolist-backend ./backend
docker build -t todolist-frontend ./frontend
```

---

## 🧪 Testes Completos

### Backend
```bash
cd backend

# Todos os testes
npm run test

# Com cobertura (target: 80%)
npm run test:coverage

# Modo watch
npm run test:watch

# Teste específico
npm run test -- tarafas.test.ts

# Debug
npm run test -- --inspect-brk
```

### Frontend
```bash
cd frontend

# Vitest
npm run test

# Com cobertura (target: 70%)
npm run test:coverage

# Interface visual
npm run test:ui

# E2E com Playwright
npm run e2e

# Playwright interface
npm run e2e:ui

# Debug Playwright
npx playwright test --debug
```

---

## 🔄 Git Workflow

### Começar Feature
```bash
# Sincronizar com upstream
git fetch upstream
git checkout develop
git merge upstream/develop

# Criar branch
git checkout -b feature/nova-funcionalidade

# Fazer mudanças...
```

### Commits
```bash
# Seguir Conventional Commits
git add .
git commit -m "feat(ui): adicionar novo filtro"
git commit -m "test(ui): adicionar testes para novo filtro"
git commit -m "fix(db): corrigir query lenta"
git commit -m "docs: atualizar README"
```

### Push & PR
```bash
# Push
git push origin feature/nova-funcionalidade

# GitHub: Criar PR

# Após merge
git checkout develop
git pull origin develop

# Deletar branch local
git branch -d feature/nova-funcionalidade

# Deletar branch remoto
git push origin --delete feature/nova-funcionalidade
```

---

## 📊 Verificação de Qualidade

### Lint
```bash
cd backend
npm run lint
npm run lint -- --fix

cd frontend
npm run lint
npm run lint -- --fix
```

### Format
```bash
cd backend
npm run format

cd frontend
npm run format
```

### Build
```bash
cd backend
npm run build

cd frontend
npm run build
npm run preview
```

---

## 🐛 Troubleshooting Rápido

### Porta em uso
```bash
# Mudar porta
PORT=3001 npm run dev
VITE_PORT=5174 npm run dev

# Ou encontrar processo
lsof -i :3000
netstat -ano | findstr :3000
```

### Dependências problemáticas
```bash
# Reinstalar
rm -rf node_modules package-lock.json
npm install

# Limpar cache
npm cache clean --force
npm install
```

### Banco de dados
```bash
cd backend

# Reset completo
npm run db:reset

# Reaplica migrations
npm run db:migrate

# Novo seed
npm run db:seed
```

### Docker problemas
```bash
# Limpar volumes
docker-compose down -v
docker-compose up -d

# Rebuild
docker-compose up --build

# Logs detalhados
docker-compose logs -f --tail=100
```

---

## 📚 Arquivos Importantes

| Arquivo | Propósito |
|---------|-----------|
| `README.md` | Overview geral |
| `SETUP_GUIDE.md` | Setup detalhado |
| `CONTRIBUTING.md` | Como contribuir |
| `backend/README.md` | API docs |
| `frontend/README.md` | Component docs |
| `docker-compose.yml` | Dev environment |
| `backend/package.json` | Backend deps |
| `frontend/package.json` | Frontend deps |
| `.env.example` | Env template |
| `.gitignore` | Git config |

---

## 🌐 URLs Locais

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |
| Database Studio | http://localhost:5555 |
| Postgres | localhost:5432 |
| Vitest UI | http://localhost:51204 |
| Playwright UI | http://localhost:3100 |

---

## 📱 API Endpoints

### Tarefas
```bash
# Listar
curl "http://localhost:3000/api/tarafas?status=ABERTA&pagina=1&limite=10"

# Criar
curl -X POST http://localhost:3000/api/tarafas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Nova","prioridade":"ALTA"}'

# Atualizar
curl -X PUT http://localhost:3000/api/tarafas/ID \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Atualizado"}'

# Concluir
curl -X PATCH http://localhost:3000/api/tarafas/ID/concluir

# Deletar
curl -X DELETE http://localhost:3000/api/tarafas/ID

# Health
curl http://localhost:3000/health
```

---

## 🎯 Fluxo Típico de Desenvolvimento

```
1. git checkout -b feature/minha-feature
   └─ Criar branch

2. npm run dev (backend + frontend)
   └─ Iniciar em modo desenvolvimento

3. Editar código
   └─ Backend: src/routes, src/schemas
   └─ Frontend: src/components, src/hooks

4. npm run lint && npm run format
   └─ Verificar e formatar código

5. npm run test
   └─ Rodar testes

6. Testar manualmente
   └─ Frontend: http://localhost:5173
   └─ Backend: curl http://localhost:3000

7. git add . && git commit -m "feat(...): ..."
   └─ Fazer commit

8. git push origin feature/minha-feature
   └─ Push para GitHub

9. Abrir Pull Request
   └─ GitHub: Criar PR

10. npm run build
    └─ Build final antes de merge
```

---

## 📦 Deploy Rápido

### Docker Build
```bash
docker build -t seu-usuario/todolist-backend:1.0.0 ./backend
docker build -t seu-usuario/todolist-frontend:1.0.0 ./frontend

docker push seu-usuario/todolist-backend:1.0.0
docker push seu-usuario/todolist-frontend:1.0.0
```

### Vercel (Frontend)
```bash
npm i -g vercel
vercel --prod
```

### Railway (Backend + Database)
```bash
# Connect GitHub
# Auto-deploy on push
# Configure env vars
```

---

## 🔍 Verificação Pré-Deploy

```bash
✅ cd backend && npm run test:coverage      # 80%+
✅ cd backend && npm run lint               # Sem erros
✅ cd backend && npm run build              # Build OK
✅ cd frontend && npm run test:coverage     # 70%+
✅ cd frontend && npm run lint              # Sem erros
✅ cd frontend && npm run build             # Build OK
✅ docker-compose up -d                     # Stack OK
✅ curl http://localhost:3000/health        # API OK
✅ curl http://localhost:5173               # Frontend OK
```

---

## 💡 Dicas Profissionais

### 1. Use TypeScript Strict
```bash
# Verificar erros TypeScript
npx tsc --noEmit
```

### 2. Mantenha Testes Atualizados
```bash
# Sempre que adicionar feature
npm run test -- --coverage
```

### 3. Commit Frequentemente
```bash
# Commits pequenos e focados
git commit -m "feat(escopo): descrição"
```

### 4. Documento Mudanças
```bash
# Atualizar CHANGELOG.md
# Adicionar comentários no código
# Update README se necessário
```

### 5. Use Git Flow
```bash
# develop para desenvolvimento
# main para produção
# feature/* para features
# bugfix/* para bugs
```

---

## 🚨 Emergências

### Tudo quebrou?
```bash
# Opção 1: Reset local
git checkout .
git clean -fd

# Opção 2: Reset repositório
rm -rf backend/node_modules frontend/node_modules
npm install (em ambas pastas)
npm run build

# Opção 3: Docker reset
docker-compose down -v
docker-compose up -d
```

### Banco corrompido?
```bash
cd backend
npm run db:reset
npm run db:migrate
npm run db:seed
```

### Container stuck?
```bash
docker-compose restart
# ou
docker-compose down
docker-compose up -d
```

---

## 📞 Documentação Completa

- 📖 [README](./README.md)
- 🚀 [SETUP_GUIDE](./SETUP_GUIDE.md)
- 🤝 [CONTRIBUTING](./CONTRIBUTING.md)
- 📊 [IMPLEMENTATION_REPORT](./IMPLEMENTATION_REPORT.md)
- ✅ [PROJECT_STATUS](./PROJECT_STATUS.md)
- 📋 [DELIVERY_SUMMARY](./DELIVERY_SUMMARY.md)

---

**Desenvolvido com ❤️ usando Spec Kit, TypeScript, React, Express e PostgreSQL**

*Versão 1.0.0 - Novembro 2025*
