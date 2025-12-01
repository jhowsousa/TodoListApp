# GitHub Actions - CI/CD Workflows

Automação completa para testar, buildar, e fazer deploy da aplicação na AWS.

## 📋 Workflows

### 1. `test.yml` - Tests & Lint
**Trigger**: Push em `main` ou `develop`, PRs

**Jobs**:
- Backend lint, build, test
- Frontend lint, build, test

**Status**: ✅ Executado automaticamente

---

### 2. `deploy-aws.yml` - Deploy Development
**Trigger**: Push na branch `develop`

**Pipeline**:
1. ✅ Checkout código
2. ✅ Configure AWS credentials (OIDC)
3. ✅ Login ECR
4. ✅ Build backend Docker image
5. ✅ Push backend para ECR
6. ✅ Build frontend Docker image
7. ✅ Push frontend para ECR
8. ✅ Terraform Init
9. ✅ Terraform Plan
10. ✅ Terraform Apply
11. ✅ Criar PR automática: develop → main

**Saída**:
- Imagens no ECR (tagged com commit SHA)
- Infraestrutura provisionada na AWS
- PR criada no GitHub para revisão

---

### 3. `deploy-release.yml` - Deploy Production
**Trigger**: PR merged para `main`

**Pipeline**:
1. ✅ Checkout código
2. ✅ Configure AWS credentials (OIDC)
3. ✅ Login ECR
4. ✅ Build backend com tag de release
5. ✅ Push backend para ECR
6. ✅ Build frontend com tag de release
7. ✅ Push frontend para ECR
8. ✅ Terraform Init
9. ✅ Terraform Apply (production)
10. ✅ Get ALB endpoint
11. ✅ Comentar no PR com informações
12. ✅ Criar GitHub Release

**Saída**:
- Imagens com tag de release (ex: `release-123`)
- Infraestrutura atualizada
- Comentário com endpoint de deploy
- Release criada com deploy info

---

## 🔄 Workflow Completo de Desenvolvimento

### Day-to-Day: Feature Development

```
1. Crie branch de feature
   git checkout -b feature/nova-funcionalidade

2. Faça mudanças locais
   git add .
   git commit -m "feat: descrição"

3. Faça push
   git push origin feature/nova-funcionalidade

4. Abra PR para develop
   - GitHub Actions roda testes
   - Se OK: pode fazer merge

5. Merge para develop
   - GitHub Actions constrói imagens Docker
   - Terraform provisiona/atualiza AWS
   - PR automática criada para main
```

### Release: Production Deployment

```
1. PR develop → main é criada automaticamente
   - Review a PR
   - Verifique teste
   - Merge quando pronto

2. GitHub Actions:
   - Constrói imagens com tag de release
   - Faz push para ECR
   - Atualiza infraestrutura
   - Cria Release no GitHub

3. Aplicação em produção!
```

---

## 🔐 GitHub Secrets Necessários

### Setup OIDC (Recomendado)

Execute o script:
```bash
bash setup-github-actions-role.sh
```

Isso cria:
- IAM Role com OIDC
- Policies necessárias
- Configuração segura

**Secrets a adicionar no GitHub**:
- `DB_PASSWORD`: Senha forte para PostgreSQL

### Setup com Access Keys (Alternativa)

**Secrets a adicionar no GitHub**:
- `AWS_ACCESS_KEY_ID`: ID da chave
- `AWS_SECRET_ACCESS_KEY`: Chave secreta
- `DB_PASSWORD`: Senha PostgreSQL

**Menos recomendado** - considere OIDC para maior segurança.

---

## 📊 Monitoramento

### Ver Status dos Workflows

1. Vá para seu repositório GitHub
2. Clique em **Actions**
3. Selecione o workflow
4. Veja status e logs

### Acessar Aplicação Deployada

```bash
# Após deploy bem-sucedido
# ALB DNS está nos outputs do Terraform

Frontend: http://<alb-dns>
API Backend: http://<alb-dns>/api/tarefas
```

### CloudWatch Logs

```bash
# Logs em tempo real
aws logs tail /ecs/todolistapp --follow --region us-east-1

# Buscar por erro
aws logs filter-log-events \
  --log-group-name /ecs/todolistapp \
  --filter-pattern "ERROR" \
  --region us-east-1
```

---

## 🆘 Troubleshooting

### GitHub Actions falha em "Configure AWS credentials"

**Problema**: Role OIDC não está configurada

**Solução**:
```bash
# Execute script de setup
bash setup-github-actions-role.sh

# Ou configure manualmente - veja AWS_DEPLOYMENT_GUIDE.md
```

### ECR push falha

**Problema**: Imagem muito grande ou timeout

**Solução**:
```bash
# Verifique tamanho da imagem
docker images | grep todolistapp

# Se > 500MB, otimize Dockerfile
# Use multi-stage build
```

### Terraform Apply falha

**Problema**: Recursos já existem ou limite de conta

**Solução**:
```bash
# Ver erro completo nos logs do GitHub Actions
# Verificar outputs do terraform plan
terraform plan -out=tfplan
```

### Aplicação não inicia no ECS

**Problema**: Erro na variável DATABASE_URL

**Solução**:
```bash
# Verificar SSM Parameter
aws ssm get-parameter --name /todolistapp/database-url --with-decryption --region us-east-1

# Verificar logs ECS
aws logs tail /ecs/todolistapp --follow --region us-east-1
```

---

## 📈 Melhorias Futuras

- [ ] Adicionar teste de smoke após deploy
- [ ] Cache de Docker layers
- [ ] Auto-scaling com target tracking
- [ ] Notificações Slack/Email
- [ ] Rollback automático em caso de erro
- [ ] Environment staging separado
- [ ] Database migrations automáticas

---

## 🔗 Referências

- [GitHub Actions Documentation](https://docs.github.com/actions)
- [AWS Credentials GitHub Action](https://github.com/aws-actions/configure-aws-credentials)
- [Terraform GitHub Action](https://github.com/hashicorp/setup-terraform)
- [Amazon ECR GitHub Action](https://github.com/aws-actions/amazon-ecr-login)

---

## ✅ Checklist de Setup

- [ ] Fork/Clone repositório
- [ ] Executar `setup-github-actions-role.sh`
- [ ] Adicionar `DB_PASSWORD` ao GitHub Secrets
- [ ] Executar `terraform init`
- [ ] Executar `terraform plan`
- [ ] Executar `terraform apply` (primeira vez)
- [ ] Fazer push para develop e monitorar
- [ ] Verificar deploy nos logs
- [ ] Testar endpoint ALB
- [ ] Fazer merge para main
- [ ] Verificar release criada
- [ ] Pronto para usar! 🚀
