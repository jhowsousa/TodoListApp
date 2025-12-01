# Frontend - TodoList UI

Interface de usuário moderna construída com React, TypeScript, Vite, Tailwind CSS e React Query.

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 📋 Scripts

```bash
npm run dev              # Modo desenvolvimento (Vite)
npm run build            # Build para produção
npm run lint             # ESLint
npm run preview          # Visualizar build
npm run test             # Vitest
npm run test:ui          # Interface visual do Vitest
npm run test:watch       # Testes em modo watch
npm run test:coverage    # Cobertura de testes
npm run e2e              # Testes E2E Playwright
npm run e2e:ui           # Interface Playwright
npm run format           # Prettier
```

## 🔧 Configuração

### Variáveis de Ambiente (.env)

```env
# API
VITE_API_URL=http://localhost:3000

# Modo desenvolvimento
VITE_DEBUG=true
```

## 📚 Estrutura

```
src/
├── main.tsx              # Entrada da aplicação
├── App.tsx               # Componente raiz
├── index.css             # Estilos globais
├── components/
│   ├── EntradaTarafa.tsx    # Formulário de criação
│   ├── ItemTarafa.tsx       # Item individual
│   ├── ListaTarafas.tsx     # Lista com paginação
│   └── FiltrosTarafas.tsx   # Controles de filtro
├── hooks/
│   └── useTarafas.ts     # Hooks do React Query
├── store/
│   └── tarafasStore.ts   # Zustand store
└── __tests__/
    ├── components/
    └── hooks/

index.html               # HTML entry point
vite.config.ts          # Vite configuration
vitest.config.ts        # Vitest configuration
tailwind.config.ts      # Tailwind configuration
```

## 🎨 Componentes

### EntradaTarafa
Formulário para criar novas tarefas.

```tsx
<EntradaTarafa />
```

**Props:**
```typescript
interface EntradaTarafaProps {
  onSuccess?: () => void
}
```

### ItemTarafa
Exibe uma tarefa individual com opções.

```tsx
<ItemTarafa tarafa={tarafa} />
```

**Props:**
```typescript
interface ItemTarafaProps {
  tarafa: TarafaDTO
  onDelete?: () => void
  onToggle?: () => void
}
```

### ListaTarafas
Lista todas as tarefas com paginação.

```tsx
<ListaTarafas />
```

### FiltrosTarafas
Controles para filtrar tarefas.

```tsx
<FiltrosTarafas />
```

## 🪝 Custom Hooks

### useTarafas
Listar tarefas com filtros e paginação.

```typescript
const { 
  data,          // { tarafas: [], paginacao: {...} }
  isLoading,
  error,
  refetch 
} = useTarafas({
  status: 'ABERTA',
  prioridade: 'ALTA',
  pagina: 1,
  limite: 10
})
```

### useCriarTarefa
Criar nova tarefa.

```typescript
const { 
  mutate: criar,
  isPending,
  error 
} = useCriarTarefa()

criar({
  titulo: 'Nova tarefa',
  prioridade: 'MEDIA'
})
```

### useAtualizarTarefa
Atualizar tarefa existente.

```typescript
const { mutate: atualizar } = useAtualizarTarefa()

atualizar({
  id: 'uuid',
  dados: { titulo: 'Atualizado' }
})
```

### useConcluirTarefa
Marcar tarefa como concluída.

```typescript
const { mutate: concluir } = useConcluirTarefa()

concluir('uuid-da-tarefa')
```

### useExcluirTarefa
Excluir tarefa.

```typescript
const { mutate: excluir } = useExcluirTarefa()

excluir('uuid-da-tarefa')
```

## 🏪 Zustand Store

Estado global de filtros:

```typescript
import { useTarafasStore } from '@/store/tarafasStore'

const store = useTarafasStore()

// Acessar estado
console.log(store.filtros)

// Atualizar filtros
store.setStatus('ABERTA')
store.setPrioridade('ALTA')
store.setCategoria('Trabalho')
store.setBusca('comprar')
store.setPagina(2)

// Limpar todos os filtros
store.limparFiltros()
```

## 🎨 Estilos com Tailwind

### Componentes Customizados

Disponíveis em `src/index.css`:

```css
/* Botões */
.btn-primary { /* ... */ }
.btn-secondary { /* ... */ }
.btn-danger { /* ... */ }

/* Inputs */
.input-base { /* ... */ }

/* Cards */
.card { /* ... */ }
```

### Uso em Componentes

```tsx
<button className="btn-primary">Criar</button>
<input className="input-base" />
<div className="card">Conteúdo</div>
```

## 🧪 Testes

### Testes Unitários

```bash
# Rodar todos
npm run test

# Modo watch
npm run test:watch

# Interface visual
npm run test:ui

# Com cobertura
npm run test:coverage
```

### Estrutura de Teste

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('EntradaTarafa', () => {
  it('deve renderizar formulário', () => {
    render(<EntradaTarafa />)
    expect(screen.getByRole('button', { name: /criar/i })).toBeInTheDocument()
  })
})
```

### Testes E2E

```bash
# Rodar testes Playwright
npm run e2e

# Interface visual
npm run e2e:ui

# Modo debug
npx playwright test --debug
```

## 🔄 Estado & Cache

### React Query Configuration

Em `src/App.tsx`:

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,      // 5 minutos
      gcTime: 1000 * 60 * 10,        // 10 minutos
      retry: 1,                       // Tentar 1 vez
      refetchOnWindowFocus: false     // Não refetch ao focar
    },
    mutations: {
      retry: 1
    }
  }
})
```

## 🐳 Docker

```bash
# Build
docker build -t todolist-frontend .

# Run
docker run -p 5173:5173 \
  -e VITE_API_URL=http://localhost:3000 \
  todolist-frontend

# Com Docker Compose
docker-compose up frontend
```

## 🚀 Build para Produção

```bash
# Build
npm run build

# Verificar resultado
npm run preview
```

Arquivos gerados em `dist/`

## 🔌 Integração com API

O Vite proxy automaticamente redireciona:
- `/api/*` → `http://localhost:3000/api/*`

Em `vite.config.ts`:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true
    }
  }
}
```

## 🎯 Fluxo de Dados

```
┌─────────────────────────────────┐
│ FiltrosTarafas (Usuario Action) │
└────────────┬────────────────────┘
             │ atualiza
             ▼
┌─────────────────────────────────┐
│ Zustand Store (filtros)         │
└────────────┬────────────────────┘
             │ lê
             ▼
┌─────────────────────────────────┐
│ useTarafas (React Query Hook)   │
└────────────┬────────────────────┘
             │ chama
             ▼
┌─────────────────────────────────┐
│ Backend API (/api/tarafas)      │
└────────────┬────────────────────┘
             │ retorna
             ▼
┌─────────────────────────────────┐
│ React Query Cache               │
└────────────┬────────────────────┘
             │ passa
             ▼
┌─────────────────────────────────┐
│ ListaTarafas Component (render) │
└─────────────────────────────────┘
```

## 🎨 Padrões de Componentes

### Container Component
```tsx
// ListaTarafas.tsx - Lógica, efeitos colaterais
export function ListaTarafas() {
  const { data, isLoading } = useTarafas()
  return <ItemTarafaList itens={data?.tarafas} />
}
```

### Presentational Component
```tsx
// ItemTarafa.tsx - Apenas renderização
export function ItemTarafa({ tarafa }: Props) {
  return <div>{tarafa.titulo}</div>
}
```

## 🚨 Troubleshooting

### Proxy não funciona
```bash
# Verificar se backend está rodando
# Verificar VITE_API_URL
# Reiniciar servidor Vite
```

### Módulos não encontrados
```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

### Componentes não atualizam
```typescript
// Verificar se está usando hooks corretamente
// Não chamar hooks dentro de condições
// Usar keys em listas
```

## 📖 Referências

- [React Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [React Query Docs](https://tanstack.com/query/latest)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Vitest Docs](https://vitest.dev/)

## 🤝 Contribuindo

1. Crie uma branch para sua feature
2. Faça suas mudanças
3. Rode os testes: `npm run test`
4. Verifique o lint: `npm run lint`
5. Formate o código: `npm run format`
6. Faça commit e push

---

**Desenvolvido com ❤️ usando React, TypeScript, Vite e Tailwind CSS**
