# 🤝 Guia de Contribuição

Obrigado por ter interesse em contribuir para o TodoList App! Este guia descreve como colaborar com o projeto.

## 📋 Código de Conduta

Todos os contribuidores devem seguir nosso código de conduta:
- ✅ Ser respeitoso e inclusivo
- ✅ Aceitar crítica construtiva
- ✅ Focar no que é melhor para a comunidade
- ❌ Sem comportamento agressivo, assediador ou discriminatório

## 🚀 Como Começar

### 1. Fork o Repositório

```bash
# No GitHub, clique em "Fork"
# Isso cria uma cópia em sua conta
```

### 2. Clone seu Fork

```bash
git clone https://github.com/SEU_USUARIO/todolist-app.git
cd app
```

### 3. Adicione Upstream

```bash
git remote add upstream https://github.com/USUARIO_ORIGINAL/todolist-app.git
git remote -v
```

### 4. Setup de Desenvolvimento

Siga o [SETUP_GUIDE.md](./SETUP_GUIDE.md)

## 🔄 Workflow de Contribuição

### Passo 1: Criar Issue (Opcional mas Recomendado)

```
Título: [TIPO] Descrição breve
Descrição: 
- O que quer fazer?
- Por que?
- Como planeja fazer?

Exemplo:
Título: [FEATURE] Adicionar filtro por data de vencimento
Descrição: Os usuários querem filtrar tarefas por período
```

### Passo 2: Sincronizar com Upstream

```bash
git fetch upstream
git checkout develop
git merge upstream/develop
git push origin develop
```

### Passo 3: Criar Branch

```bash
git checkout -b feature/nova-funcionalidade
```

### Passo 4: Fazer Mudanças

```bash
# Editar arquivos
# Testar mudanças localmente
npm run test      # Backend
npm run lint      # Verificar style
```

### Passo 5: Commits

Siga [Conventional Commits](./GIT_WORKFLOW.md#📝-conventional-commits):

```bash
git add .
git commit -m "feat(ui): adicionar filtro por data"
git commit -m "test(ui): adicionar testes para novo filtro"
```

### Passo 6: Push

```bash
git push origin feature/nova-funcionalidade
```

### Passo 7: Pull Request

1. Vá em GitHub
2. Clique "Compare & Pull Request"
3. Preencha o template
4. Submeta

## 📋 Tipos de Contribuição

### 🐛 Reportar Bugs

```markdown
## Descrição do Bug
Descrição clara e concisa.

## Como Reproduzir
1. Vá para...
2. Clique em...
3. Veja o erro

## Comportamento Esperado
Descreva o que deveria acontecer.

## Screenshots
Se aplicável.

## Ambiente
- OS: [ex: macOS 13.0]
- Node: [ex: v18.0.0]
- Browser: [ex: Chrome 120]
```

### ✨ Sugerir Features

```markdown
## Descrição
Descrição da feature desejada.

## Caso de Uso
Por que isso seria útil?

## Possível Solução
Sua ideia de implementação (opcional).

## Contexto Adicional
Qualquer informação relevante.
```

### 📚 Melhorar Documentação

```bash
# Editar arquivos .md
# Testar links
# Verificar ortografia
```

### 🧪 Adicionar Testes

```bash
cd backend
npm run test -- --coverage

cd frontend
npm run test -- --coverage
```

## ✅ Checklist Antes de Submeter PR

- [ ] Fork sincronizado com upstream
- [ ] Branch criada de develop
- [ ] Código segue style guide do projeto
- [ ] Testes adicionados/atualizados
- [ ] `npm run test` passa
- [ ] `npm run lint` passa (sem warnings)
- [ ] `npm run format` rodou
- [ ] Documentação atualizada
- [ ] Commits seguem Conventional Commits
- [ ] PR template preenchido completamente

## 🎯 Padrões do Projeto

### TypeScript

```typescript
// ✅ Bom
interface TarefaDTO {
  id: string
  titulo: string
  prioridade: 'ALTA' | 'MEDIA' | 'BAIXA'
}

function criarTarefa(dados: TarefaDTO): Promise<TarefaDTO> {
  // ...
}

// ❌ Ruim
function criarTarefa(dados: any): any {
  // ...
}
```

### React

```typescript
// ✅ Bom
export function MeuComponente({ prop1, prop2 }: Props) {
  const [estado, setEstado] = useState('')
  
  return <div>{prop1}</div>
}

// ❌ Ruim
export default function MeuComponente(props) {
  const [a, b] = useState('')
  return <div>{props.x}</div>
}
```

### Testes

```typescript
// ✅ Bom
describe('Função importante', () => {
  it('deve retornar X quando Y', () => {
    expect(resultado).toBe(esperado)
  })
  
  it('deve lançar erro quando invalido', () => {
    expect(() => funcao(invalido)).toThrow()
  })
})

// ❌ Ruim
it('test', () => {
  const x = funcao()
  expect(x).toBeDefined()
})
```

## 📖 Estrutura de Pastas

```
app/
├── backend/
│   ├── src/
│   │   ├── routes/        # Rotas da API
│   │   ├── schemas/       # Validação Zod
│   │   ├── middleware/    # Middlewares
│   │   └── __tests__/     # Testes
│   ├── prisma/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── hooks/         # Custom Hooks
│   │   ├── store/         # Zustand Store
│   │   └── __tests__/     # Testes
│   └── package.json
└── .specify/              # Documentação Spec Kit
```

## 🧪 Rodar Testes Localmente

```bash
# Backend
cd backend
npm install
npm run test              # Todos os testes
npm run test:coverage     # Com cobertura
npm run test:watch        # Modo watch

# Frontend
cd frontend
npm install
npm run test              # Vitest
npm run test:coverage     # Com cobertura
npm run e2e               # Playwright
```

## 🎨 Code Style

### ESLint & Prettier

```bash
# Backend
cd backend
npm run lint              # Verificar
npm run format            # Formatar

# Frontend
cd frontend
npm run lint              # Verificar
npm run format            # Formatar
```

### Convenções de Naming

```typescript
// Componentes React
export function MeuComponente() {}      // PascalCase

// Funções
function calcularTotal() {}             // camelCase

// Constantes
const MAX_TENTATIVAS = 3                // UPPER_CASE

// Variáveis
const nomeUsuario = 'João'              // camelCase

// Tipos/Interfaces
interface TarefaDTO {}                  // PascalCase com sufixo
type Status = 'ABERTA' | 'CONCLUIDA'    // PascalCase

// Arquivos
components/MeuComponente.tsx            // PascalCase para componentes
hooks/useMeuHook.ts                     // camelCase para hooks
services/apiService.ts                  // camelCase para services
```

## 📝 Commit Message Guidelines

```
<tipo>(<escopo>): <descrição concisa>

<corpo detalhado se necessário>

<referência para issue ou PR>
```

### Exemplos

```
feat(api): adicionar endpoint de busca
"Add search functionality to tasks API"

fix(ui): corrigir alinhamento em mobile
"Fix button alignment on screens < 768px"

test(db): cobrir casos extremos de validação
"Add tests for edge cases in schema validation"

docs: atualizar instruções de setup
"Update setup guide with Docker Compose steps"

refactor(store): simplificar lógica de filtros
"Refactor filter logic to improve readability and performance"
```

## 🔗 Links Úteis

- [Issues do Projeto](https://github.com/seu-usuario/todolist-app/issues)
- [Pull Requests](https://github.com/seu-usuario/todolist-app/pulls)
- [Discussões](https://github.com/seu-usuario/todolist-app/discussions)
- [Spec Kit Docs](./.specify/)
- [Setup Guide](./SETUP_GUIDE.md)

## 👥 Reconhecimento

Todos os contribuidores são reconhecidos em:
- README.md (seção Contributors)
- Release notes
- CHANGELOG.md

## ❓ Dúvidas?

- Abra uma [discussão](https://github.com/seu-usuario/todolist-app/discussions)
- Crie uma [issue](https://github.com/seu-usuario/todolist-app/issues)
- Entre em contato: seu-email@exemplo.com

## 🎉 Obrigado!

Sua contribuição ajuda a melhorar o projeto para todos!

---

**Versão 1.0**
Última atualização: Novembro 2025
