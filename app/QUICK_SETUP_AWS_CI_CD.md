# 🚀 TodoListApp - Setup Completo AWS + GitHub Actions

Guia rápido para colocar a aplicação em produção na AWS com CI/CD automatizado.

## 📋 O que foi criado

### ✅ Terraform Infrastructure
- **VPC**: VPC com subnets públicas/privadas, NAT Gateways
- **Database**: RDS PostgreSQL 16 (t3.micro, free tier)
- **Container Orchestration**: ECS Fargate cluster
- **Container Registry**: ECR repositories (backend, frontend)
- **Load Balancing**: Application Load Balancer com health checks
- **Logging**: CloudWatch logs para ECS tasks
- **Security**: Security groups e IAM roles

### ✅ GitHub Actions Workflows
- **`test.yml`**: Testa backend e frontend em PRs
- **`deploy-aws.yml`**: Deploy automático para develop
- **`deploy-release.yml`**: Deploy de release para main

## 🔐 Setup de Credenciais AWS (30 minutos)

### Passo 1: Criar IAM Role

Há duas opções:

#### Opção A: OIDC (Mais seguro ⭐ Recomendado)

```bash
# No seu terminal local, na pasta do projeto
bash setup-github-actions-role.sh
```

Isso vai:
- Criar IAM Role com OIDC
- Configurar policies de ECR, ECS, RDS, etc
- Exibir o ARN da role

#### Opção B: Access Keys (Simples)

1. Vá para [AWS IAM Console](https://console.aws.amazon.com/iam/)
2. **Users** → **Create user** → `github-actions-user`
3. Clique no usuário
4. **Security credentials** → **Create access key**
5. Copie Access Key ID e Secret

### Passo 2: Adicionar GitHub Secrets

1. Vá para seu repositório: https://github.com/jhowsousa/TodoListApp
2. **Settings** → **Secrets and variables** → **Actions**
3. **New repository secret**

#### Se usou OIDC:
```
Nome: DB_PASSWORD
Valor: SuaSenhaForte123!
```

#### Se usou Access Keys:
```
Nome: AWS_ACCESS_KEY_ID
Valor: <seu-access-key>

Nome: AWS_SECRET_ACCESS_KEY
Valor: <seu-secret-key>

Nome: DB_PASSWORD
Valor: SuaSenhaForte123!
```

## 🏗️ Provisionar Infraestrutura (45 minutos)

### Passo 1: Setup Local

```bash
cd terraform/environments/dev

# Copiar arquivo de exemplo
cp terraform.tfvars.example terraform.tfvars

# Editar valores (importante: mude db_password!)
nano terraform.tfvars
```

### Passo 2: Inicializar Terraform

```bash
# Ainda em terraform/environments/dev
terraform init

# Validar configuração
terraform plan
```

### Passo 3: Criar Infraestrutura

```bash
terraform apply

# Confirmar digitando "yes"
# Vai levar ~15-20 minutos
```

### Passo 4: Verificar Outputs

```bash
terraform output

# Você vai ver algo como:
# alb_dns_name = "todolistapp-alb-xxxx.us-east-1.elb.amazonaws.com"
```

## 🚀 Deploy da Aplicação

### Primeiro Deploy (via GitHub Actions)

```bash
# Voltar para raiz do projeto
cd ../../../

# Fazer push para develop
git push origin develop

# GitHub Actions vai:
# 1. Testar código
# 2. Buildar imagens Docker
# 3. Fazer push para ECR
# 4. Atualizar infraestrutura com Terraform
# 5. Criar PR automática para main

# Acompanhe em: https://github.com/jhowsousa/TodoListApp/actions
```

### Acessar Aplicação

```bash
# URL da aplicação (depois do deploy)
http://todolistapp-alb-xxxx.us-east-1.elb.amazonaws.com

# Frontend
http://todolistapp-alb-xxxx.us-east-1.elb.amazonaws.com

# Backend API
http://todolistapp-alb-xxxx.us-east-1.elb.amazonaws.com/api/tarefas
```

## 📊 Fluxo de Trabalho Diário

### Desenvolvimento

```bash
# 1. Criar branch
git checkout -b feature/nova-funcionalidade

# 2. Fazer mudanças
# ... editar código ...

# 3. Commit
git add .
git commit -m "feat: descrição da funcionalidade"

# 4. Push
git push origin feature/nova-funcionalidade

# 5. Abrir PR no GitHub
# GitHub Actions testa automaticamente

# 6. Se tudo OK, merge para develop
# GitHub Actions faz deploy automaticamente
```

### Release para Produção

```bash
# 1. PR develop → main é criada automaticamente após merge
# 2. Review a PR
# 3. Merge quando pronto para produção
# 4. GitHub Actions:
#    - Constrói imagens com tag de release
#    - Atualiza infraestrutura
#    - Cria Release no GitHub
```

## 🔍 Monitorar Deployments

### GitHub Actions
```
https://github.com/jhowsousa/TodoListApp/actions
```

### CloudWatch Logs
```bash
aws logs tail /ecs/todolistapp --follow --region us-east-1
```

### ECS Tasks
```bash
aws ecs list-tasks --cluster todolistapp-cluster --region us-east-1
```

## 💰 Custos Estimados

| Serviço | Custo/mês | Notas |
|---------|----------|-------|
| ECS Fargate | $30 | Free tier+30 |
| RDS PostgreSQL | $20 | Free tier primeiro ano |
| ALB | $16 | Sem free tier |
| NAT Gateway | $45 | 2 gateways |
| **Total** | **~$111** | Primeiros 12m: ~$66 |

## ⚠️ Importante

1. **Nunca commitar `terraform.tfvars`** - contém senha do banco
2. **Mude a `db_password`** antes de provisionar
3. **Sempre fazer `terraform plan` antes de apply**
4. **GitHub Secrets**: Mude `DB_PASSWORD` regularmente

## 🆘 Troubleshooting

### GitHub Actions falha
```bash
# Ver logs completos
# https://github.com/jhowsousa/TodoListApp/actions
# Clique no workflow que falhou
```

### Terraform apply falha
```bash
# Verificar estado local
terraform state list

# Ver detalhes de um recurso
terraform state show aws_db_instance.main
```

### Aplicação não inicia
```bash
# Ver logs ECS
aws logs tail /ecs/todolistapp --follow --region us-east-1

# Ver tasks
aws ecs describe-tasks \
  --cluster todolistapp-cluster \
  --tasks <task-arn> \
  --region us-east-1
```

## 📚 Documentação Completa

- **[AWS Deployment Guide](AWS_DEPLOYMENT_GUIDE.md)** - Setup detalhado
- **[Terraform README](terraform/README.md)** - Guia completo do Terraform
- **[GitHub Workflows](github/WORKFLOWS.md)** - Documentação dos workflows

## 🎯 Próximos Passos

1. ✅ Setup credenciais AWS
2. ✅ Adicionar GitHub Secrets
3. ✅ Terraform init + plan + apply
4. ✅ Fazer push para develop
5. ✅ Monitorar deployment
6. ✅ Testar aplicação
7. ✅ Fazer merge para main (production)
8. ✅ Pronto para usar! 🚀

## 📞 Suporte

Para problemas:
1. Verifique logs do GitHub Actions
2. Verifique CloudWatch Logs
3. Veja AWS_DEPLOYMENT_GUIDE.md
4. Veja terraform/README.md

---

**Status**: ✅ Pronto para Deploy
**Last Updated**: Dezembro 2024
