# Contribuindo para o TodoList App

Obrigado por considerar contribuir! Este documento descreve o processo de contribuição.

## 🚀 Primeiros Passos

### Setup Local

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/todolist-app.git
cd todolist-app

# Crie uma branch para sua feature
git checkout -b feature/sua-feature

# Instale dependências
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### Rodar Localmente

```bash
# Com Docker
docker-compose up -d

# Ou sem Docker (2 terminais)
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

## 📝 Processo de Contribuição

### 1. Faça suas mudanças

- **Backend**: Altere arquivos em `backend/src/`
- **Frontend**: Altere arquivos em `frontend/src/`
- **Docs**: Altere arquivos em `docs/` ou README.md

### 2. Teste suas mudanças

```bash
# Backend
cd backend
npm run build    # Verificar compilação TypeScript
npm test         # Rodar testes
npm run lint     # Verificar código

# Frontend
cd frontend
npm run build    # Verificar build
npm test         # Rodar testes
npm run lint     # Verificar código
```

### 3. Commit com mensagens claras

```bash
# Use conventional commits
git commit -m "feat: adicionar nova funcionalidade"
git commit -m "fix: corrigir bug na listagem"
git commit -m "docs: atualizar documentação da API"
git commit -m "chore: atualizar dependências"
```

**Prefixos recomendados:**
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Mudanças em documentação
- `style:` - Formatação, sem mudanças de lógica
- `refactor:` - Refatoração de código
- `test:` - Adicionar/atualizar testes
- `chore:` - Atualizações de dependências, etc

### 4. Push e crie Pull Request

```bash
git push origin feature/sua-feature
```

No GitHub:
1. Clique em "New Pull Request"
2. Descreva suas mudanças
3. Aguarde revisão

## ✅ Checklist antes de submeter PR

- [ ] Código compila/constrói sem erros
- [ ] Testes passam (`npm test`)
- [ ] Linter passa (`npm run lint`)
- [ ] Commits têm mensagens descritivas
- [ ] Documentação atualizada (se necessário)
- [ ] Sem console.log ou debug code
- [ ] Pull request tem descrição clara

## 🏗️ Estrutura de Pastas

```
backend/src/
├── middleware/      # Middlewares Express
├── routes/          # Definição de rotas
├── schemas/         # Validação com Zod
├── utils/           # Utilitários (logger, etc)
└── index.ts         # Entry point

frontend/src/
├── components/      # Componentes React
├── hooks/           # Custom hooks
├── store/           # Estado global (Zustand)
└── main.tsx         # Entry point
```

## 🐛 Reportar Bugs

Use GitHub Issues com o template:

```markdown
## Descrição
[Descreva o problema]

## Como reproduzir
1. ...
2. ...
3. ...

## Comportamento esperado
[O que deveria acontecer]

## Comportamento atual
[O que está acontecendo]

## Ambiente
- OS: [Windows/Linux/Mac]
- Browser: [Chrome/Firefox/Safari]
- Node version: [20.x]
```

## 💡 Sugestões de Funcionalidades

Use GitHub Discussions ou Issues com o prefixo `[FEATURE]`.

## 📚 Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [API Reference](docs/API.md)
- [Setup Completo](docs/SETUP.md)

## ❓ Dúvidas?

Abra uma Issue com o label `question` ou use GitHub Discussions.

---

**Obrigado por contribuir! 🎉**
