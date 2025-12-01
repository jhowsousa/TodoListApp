# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não Lançado]

### Planejado
- [ ] Temas (claro/escuro)
- [ ] Internacionalização (i18n)
- [ ] PWA (Progressive Web App)
- [ ] Sync offline
- [ ] Integração com calendário
- [ ] Exportar tarefas (PDF, CSV)
- [ ] Colaboração em tempo real
- [ ] Mobile app (React Native)

---

## [1.0.0] - 2025-11-25

### ✨ Adicionado

#### Backend
- ✅ API REST completa com Express.js e TypeScript
- ✅ 6 endpoints CRUD para gerenciamento de tarefas
- ✅ Validação com Zod para todos os inputs
- ✅ Autenticação e autorização básica
- ✅ Filtros avançados (status, prioridade, categoria, busca)
- ✅ Paginação com offset/limit
- ✅ Enums para Status, Prioridade, Recorrência
- ✅ Middleware de tratamento de erros centralizado
- ✅ Logging estruturado
- ✅ Testes unitários com Jest e Supertest (80%+ cobertura)
- ✅ Prisma ORM com migrations
- ✅ Seed script com dados de teste
- ✅ Health check endpoint

#### Frontend
- ✅ Interface React com TypeScript
- ✅ 4 componentes principais (EntradaTarafa, ItemTarafa, ListaTarafas, FiltrosTarafas)
- ✅ React Query para data fetching e caching
- ✅ Zustand para state management (filtros)
- ✅ Tailwind CSS com componentes customizados
- ✅ Responsivo (mobile, tablet, desktop)
- ✅ Formulário de criação de tarefas
- ✅ Filtros por status, prioridade, categoria
- ✅ Busca full-text
- ✅ Paginação
- ✅ Loading skeletons
- ✅ Error handling e retry
- ✅ Empty states
- ✅ Testes unitários com Vitest (70%+ cobertura)
- ✅ Testes E2E com Playwright
- ✅ Vite para build otimizado
- ✅ Hot Module Replacement (HMR)

#### Infraestrutura
- ✅ Docker Compose para desenvolvimento local
- ✅ PostgreSQL 14 containerizado
- ✅ Dockerfiles para backend e frontend
- ✅ Volume mounts para hot reload
- ✅ Health checks nos containers
- ✅ Network compartilhada entre serviços
- ✅ Configuração de portas (5432, 3000, 5173)

#### Documentação
- ✅ README.md completo com arquitetura
- ✅ Backend README com API docs
- ✅ Frontend README com componentes
- ✅ SETUP_GUIDE.md com instruções passo a passo
- ✅ CONTRIBUTING.md com guia para contribuidores
- ✅ Documentação Spec Kit (constituição, specs, plano, tarefas, checklist)

### 🔧 Técnico

**Dependências Backend:**
```json
{
  "express": "^4.18.2",
  "prisma": "^5.0.0",
  "@prisma/client": "^5.0.0",
  "zod": "^3.22.0",
  "typescript": "^5.2.0",
  "jest": "^29.7.0",
  "@types/jest": "^29.5.0",
  "ts-jest": "^29.1.0",
  "supertest": "^6.3.0"
}
```

**Dependências Frontend:**
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@tanstack/react-query": "^5.0.0",
  "zustand": "^4.4.0",
  "axios": "^1.5.0",
  "tailwindcss": "^3.3.0",
  "vite": "^5.0.0",
  "vitest": "^1.0.0",
  "@playwright/test": "^1.40.0"
}
```

### 📊 Métricas de Qualidade
- ✅ Cobertura de testes: Backend 80%+, Frontend 70%+
- ✅ TypeScript strict mode ativado
- ✅ ESLint com regras customizadas
- ✅ Prettier para formatação automática
- ✅ Type safety em 100% do código crítico

### 🔐 Segurança
- ✅ Validação de inputs com Zod
- ✅ CORS configurado
- ✅ Rate limiting pronto para implementação
- ✅ Sanitização de strings
- ✅ SQL injection protection (via Prisma)

---

## [0.1.0] - 2025-11-20

### ✨ Adicionado
- Setup inicial do projeto
- Estrutura de pastas backend e frontend
- Configuração de TypeScript
- Configuração de Docker Compose
- Documentação inicial

---

## [Alpha] - 2025-11-15

### ✨ Adicionado
- Conceito inicial do projeto
- Documentação Spec Kit
- Definição de requisitos

---

## Guia de Mudanças Futuras

### v1.1.0 (Q1 2026)
- [ ] Autenticação com JWT
- [ ] Multi-usuário com compartilhamento
- [ ] Notificações por email
- [ ] API de integração webhook
- [ ] Métricas e analytics

### v1.2.0 (Q2 2026)
- [ ] Modo dark theme
- [ ] Internacionalização (PT, EN, ES)
- [ ] PWA com offline support
- [ ] Sincronização em tempo real com WebSockets
- [ ] Backup automático

### v2.0.0 (Q4 2026)
- [ ] Collaborative editing
- [ ] Mobile app (React Native)
- [ ] Plugins/extensions system
- [ ] API GraphQL
- [ ] Machine Learning para sugestões

---

## 🔄 Como Reportar Mudanças

Quando contribuir, atualize o changelog:

1. Adicione sua mudança na seção [Não Lançado] sob apropriado subsection
2. Possíveis subsections: Adicionado, Alterado, Descontinuado, Removido, Corrigido, Segurança
3. Use o formato: `- ✅ [COMPONENTE] descrição`

### Exemplo
```markdown
### Adicionado
- ✅ [UI] Novo filtro por data de vencimento
- ✅ [API] Endpoint de exportação CSV

### Corrigido
- 🔧 [UI] Alinhamento de botões em mobile
- 🔧 [API] Validação de email duplicado

### Removido
- ❌ [Deprecated] Filtro legado de categorias
```

---

## Versionamento

Versões são numeradas da seguinte forma: `MAJOR.MINOR.PATCH`

- **MAJOR**: Mudanças que quebram compatibilidade
- **MINOR**: Novas funcionalidades mantendo compatibilidade
- **PATCH**: Correções de bugs

### Tags Git
```bash
# Criar tag
git tag -a v1.0.0 -m "Release version 1.0.0"

# Fazer push
git push origin v1.0.0

# Listar tags
git tag -l
```

---

## Links Relacionados

- [Issues Open](https://github.com/seu-usuario/todolist-app/issues)
- [Pull Requests](https://github.com/seu-usuario/todolist-app/pulls)
- [Releases](https://github.com/seu-usuario/todolist-app/releases)
- [Roadmap](./docs/ROADMAP.md)

---

**Última atualização**: Novembro 2025
**Mantido por**: Seu Nome e contribuidores
