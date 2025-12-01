# 📋 TodoList App - Gerenciador de Tarefas

Uma aplicação web moderna para gerenciar tarefas pessoais e profissionais, construída com **React**, **Express.js**, **PostgreSQL** e **TypeScript**.

## 🌟 Características

- ✅ **Criar, editar e excluir tarefas**
- 🎯 **Definir prioridades** (Alta, Média, Baixa)
- 📅 **Definir datas de vencimento**
- 📂 **Organizar por categorias**
- 🔍 **Filtrar e buscar tarefas**
- 🔄 **Tarefas recorrentes** (Diária, Semanal, Mensal)
- 📱 **Responsivo** (mobile, tablet, desktop)
- ♿ **Acessível** (WCAG 2.1 AA)
- 🚀 **Performance otimizada**

## 🏗️ Arquitetura

```
┌─────────────────┐
│   Frontend      │ (React + TypeScript + Tailwind CSS)
│  (Port 5173)    │
└────────┬────────┘
         │ HTTP/REST
┌────────▼────────┐
│   Backend API   │ (Express.js + TypeScript + Zod)
│  (Port 3000)    │
└────────┬────────┘
         │ SQL
┌────────▼────────┐
│   PostgreSQL    │ (Port 5432)
│   Database      │
└─────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **Node.js 18+** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **PostgreSQL** - Database
- **Zod** - Validation
- **Jest** - Testing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Query** - Data fetching
- **Zustand** - State management
- **Vitest** - Unit testing
- **Playwright** - E2E testing

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- Docker & Docker Compose (opcional)
- PostgreSQL 14+ (se não usar Docker)

### Opção 1: Com Docker Compose (Recomendado)

```bash
# Clonar repositório
git clone <seu-repositório>
cd app

# Iniciar todos os serviços
docker-compose up -d

# Aplicar migrações do banco
docker-compose exec backend npm run db:migrate

# Seed do banco (dados de teste)
docker-compose exec backend npm run db:seed
```

A aplicação estará disponível em:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Database**: localhost:5432

### Opção 2: Instalação Local

#### Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações

# Executar migrações
npm run db:migrate

# Seed do banco
npm run db:seed

# Iniciar servidor
npm run dev
```

#### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

## 📚 Scripts Disponíveis

### Backend

```bash
npm run dev          # Iniciar em modo desenvolvimento
npm run build        # Build para produção
npm run start        # Iniciar versão de produção
npm run test         # Executar testes
npm run test:watch   # Testes em modo watch
npm run test:coverage # Cobertura de testes
npm run lint         # Lint com ESLint
npm run format       # Formatar código com Prettier
npm run db:migrate   # Executar migrações do Prisma
npm run db:seed      # Seed do banco de dados
npm run db:studio    # Abrir Prisma Studio
```

### Frontend

```bash
npm run dev          # Iniciar servidor Vite
npm run build        # Build para produção
npm run lint         # Lint com ESLint
npm run preview      # Preview da build
npm run test         # Executar testes Vitest
npm run test:ui      # Interface visual de testes
npm run test:coverage # Cobertura de testes
npm run e2e          # Testes E2E com Playwright
npm run e2e:ui       # Interface Playwright
```

## 📖 Documentação da API

### Endpoints

#### GET /api/tarefas
Listar tarefas com filtros opcionais

**Query Parameters:**
- `status`: ABERTA, CONCLUIDA, ARQUIVADA
- `prioridade`: ALTA, MEDIA, BAIXA
- `categoria`: string
- `pagina`: número (padrão: 1)
- `limite`: número (padrão: 10, máximo: 100)

**Response:**
```json
{
  "sucesso": true,
  "dados": [
    {
      "id": "uuid",
      "titulo": "string",
      "descricao": "string",
      "status": "ABERTA",
      "prioridade": "MEDIA",
      "categoria": "Trabalho",
      "dataVencimento": "2025-12-31T23:59:59Z",
      "padraoRecorrencia": "DIARIO",
      "etiquetas": ["tag1", "tag2"],
      "criadoEm": "2025-11-25T10:00:00Z",
      "atualizadoEm": "2025-11-25T10:00:00Z",
      "concluidoEm": null
    }
  ],
  "paginacao": {
    "pagina": 1,
    "limite": 10,
    "total": 25,
    "totalPaginas": 3
  }
}
```

#### POST /api/tarefas
Criar nova tarefa

**Body:**
```json
{
  "titulo": "Comprar mantimentos",
  "descricao": "Leite, pão, ovos",
  "prioridade": "MEDIA",
  "categoria": "Pessoal",
  "dataVencimento": "2025-12-31T23:59:59Z",
  "padraoRecorrencia": "NENHUM",
  "etiquetas": ["compras"]
}
```

#### GET /api/tarefas/:id
Obter tarefa específica

#### PUT /api/tarefas/:id
Atualizar tarefa

#### PATCH /api/tarefas/:id/concluir
Marcar tarefa como concluída

#### DELETE /api/tarefas/:id
Excluir tarefa

## 🧪 Testes

### Backend

```bash
# Testes unitários
npm run test

# Testes com coverage
npm run test:coverage

# Testes em modo watch
npm run test:watch
```

### Frontend

```bash
# Testes unitários
npm run test

# Testes com interface visual
npm run test:ui

# Testes com coverage
npm run test:coverage

# Testes E2E
npm run e2e

# Testes E2E com interface
npm run e2e:ui
```

## 🚀 Deploy

### Usando Docker

```bash
# Build da imagem
docker build -t todolist-backend ./backend
docker build -t todolist-frontend ./frontend

# Push para registry
docker push seu-registry/todolist-backend
docker push seu-registry/todolist-frontend

# Deploy em produção
docker-compose -f docker-compose.prod.yml up -d
```

### Variáveis de Ambiente

**Backend (.env):**
```
DATABASE_URL=postgresql://user:password@host:5432/dbname
PORT=3000
NODE_ENV=production
CORS_ORIGIN=https://seu-dominio.com
```

**Frontend (.env):**
```
VITE_API_URL=https://api.seu-dominio.com
```

## 📊 Estrutura do Projeto

```
.
├── backend/
│   ├── src/
│   │   ├── routes/           # Rotas da API
│   │   ├── schemas/          # Schemas Zod
│   │   ├── middleware/       # Middlewares
│   │   ├── models/           # Modelos
│   │   └── __tests__/        # Testes
│   ├── prisma/
│   │   ├── schema.prisma     # Schema do banco
│   │   └── seed.ts           # Seed script
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── hooks/            # Custom hooks
│   │   ├── store/            # Zustand store
│   │   ├── __tests__/        # Testes
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   └── package.json
│
├── docs/                     # Documentação
├── docker-compose.yml        # Docker Compose local
├── README.md                 # Este arquivo
└── .gitignore
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Especificação

Este projeto segue a metodologia **Spec Kit**. Veja a documentação completa em:
- [Constituição do Projeto](./.specify/memory/constituição.md)
- [Especificação de Features](./.specify/specs/)
- [Plano de Implementação](./.specify/plans/)
- [Tarefas](./.specify/tasks/)
- [Checklist de Qualidade](./.specify/checklists/)

## 🐛 Reportar Bugs

Use a seção de [Issues](https://github.com/seu-usuario/todolist-app/issues) para reportar bugs.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Autores

- Seu Nome - Desenvolvedor Principal

## 🙏 Agradecimentos

- Comunidade React
- Comunidade TypeScript
- Prisma Team
- Tailwind CSS

---

**Última atualização**: Novembro 2025
