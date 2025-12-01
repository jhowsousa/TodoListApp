# Terraform - Infrastructure as Code

Aqui estão os arquivos Terraform para provisionar a infraestrutura AWS necessária para rodar a aplicação TodoListApp em produção.

## 📁 Estrutura

```
terraform/
├── modules/
│   ├── vpc/          # VPC, Subnets, Internet Gateway, NAT Gateway, Route Tables
│   ├── alb/          # Application Load Balancer, Target Groups, Listeners
│   ├── rds/          # RDS PostgreSQL Database
│   └── ecs/          # ECS Cluster, ECR Repositories, Task Definitions, Services
└── environments/
    └── dev/          # Configuração de desenvolvimento
        ├── main.tf              # Provider e backend
        ├── resources.tf         # Chamada dos módulos
        ├── variables.tf         # Variáveis de entrada
        ├── outputs.tf           # Outputs
        └── terraform.tfvars     # Valores das variáveis (não commitado)
```

## 🚀 Quick Start

### 1. Pré-requisitos
```bash
# Instalar Terraform
brew install terraform  # macOS
# ou
choco install terraform # Windows
# ou
sudo apt-get install terraform # Linux

# Instalar AWS CLI
brew install awscli
# Configurar credenciais
aws configure
```

### 2. Setup Inicial

```bash
cd terraform/environments/dev

# Copiar arquivo de exemplo
cp terraform.tfvars.example terraform.tfvars

# Editar terraform.tfvars com seus valores
# IMPORTANTE: Mudar db_password!
nano terraform.tfvars
```

### 3. Provisionar Infraestrutura

```bash
# Inicializar Terraform
terraform init

# Ver plano de criação
terraform plan

# Aplicar mudanças
terraform apply

# Confirmar digitando "yes"
```

### 4. Obter Outputs

```bash
# Após deploy bem-sucedido
terraform output

# Copiar ALB DNS Name
terraform output -raw alb_dns_name
```

## 📊 Recursos Criados

### VPC
- 1 VPC (10.0.0.0/16)
- 2 Subnets Públicas
- 2 Subnets Privadas
- 1 Internet Gateway
- 2 NAT Gateways (Alta Disponibilidade)
- Route Tables (Pública e Privada)

### Database
- RDS PostgreSQL 16 (t3.micro - free tier elegível)
- Multi-AZ: Não (para reduzir custos)
- Backup: 7 dias
- 20GB de armazenamento

### Container Orchestration
- ECS Fargate Cluster
- 2 Task Definitions (Backend + Frontend)
- 2 Services (1 replica cada)
- Fargate capacity provider

### Container Registry
- 2 ECR Repositories (backend, frontend)
- Auto-delete de imagens antigas (máximo 5)

### Load Balancing
- Application Load Balancer
- 2 Target Groups (Backend porta 3000, Frontend porta 5173)
- Health checks cada 30 segundos
- Listener rule para /api/* → Backend

### Monitoring
- CloudWatch Log Group (/ecs/todolistapp)
- Retenção de 7 dias

## 📝 Variáveis Disponíveis

Edite `terraform.tfvars`:

```hcl
aws_region        = "us-east-1"      # Região AWS
aws_account_id    = "455656516575"   # Seu Account ID
app_name          = "todolistapp"    # Nome da aplicação
environment       = "dev"            # Ambiente
vpc_cidr          = "10.0.0.0/16"    # Range de IP da VPC
db_username       = "postgres"       # Usuário do RDS
db_password       = "SenhaForte123!" # Senha do RDS (MUDE!)
db_name           = "todolist_db"    # Nome do banco de dados
```

## 🔄 Comandos Úteis

```bash
# Planejar mudanças
terraform plan

# Aplicar mudanças
terraform apply

# Destruir infraestrutura
terraform destroy

# Validar sintaxe
terraform validate

# Formatar código
terraform fmt -recursive

# Ver estado
terraform show

# Ver output específico
terraform output alb_dns_name
```

## 🔐 State Management

**Por padrão**, o state é armazenado localmente (`terraform.tfstate`).

### Para usar S3 Backend (recomendado):

1. Descomente a seção `backend "s3"` em `environments/dev/main.tf`
2. Crie S3 bucket e DynamoDB table:

```bash
# Criar bucket S3
aws s3 mb s3://todolistapp-tfstate --region us-east-1

# Ativar versionamento
aws s3api put-bucket-versioning \
  --bucket todolistapp-tfstate \
  --versioning-configuration Status=Enabled

# Criar DynamoDB table para lock
aws dynamodb create-table \
  --table-name todolistapp-tflock \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1
```

## 📊 Custos Estimados (us-east-1)

| Serviço | Quantidade | Custo/mês | Notas |
|---------|-----------|----------|-------|
| ECS Fargate (256 CPU, 512 MB) | 2 tasks | $30 | Free tier +$30 |
| RDS PostgreSQL t3.micro | 1 db | $20 | Free tier primeiro ano |
| ALB | 1 | $16 | Sem free tier |
| NAT Gateway | 2 | $45 | $0.045/hora cada |
| **Total** | | **~$111** | Primeiros 12 meses: ~$66 |

## 🆘 Troubleshooting

### Erro: "Access Denied"
```bash
# Verifique credenciais AWS
aws sts get-caller-identity

# Configure credenciais
aws configure
```

### Erro: "InvalidParameterException" no RDS
```bash
# Valide a senha (mínimo 8 caracteres)
# Não use caracteres especiais que precisem escape
```

### ECS Tasks não iniciam
```bash
# Verifique logs
aws logs tail /ecs/todolistapp --follow

# Verifique security groups
aws ec2 describe-security-groups --filters "Name=tag:Name,Values=todolistapp*"
```

## 📚 Referências

- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest)
- [AWS ECS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ECS_FARGATE.html)
- [Terraform Best Practices](https://www.terraform.io/cloud-docs/recommended-practices)

## ⚠️ Importante

- **Nunca commitar `terraform.tfvars`** - contém senhas!
- Manter `.terraform/` no `.gitignore`
- Sempre executar `terraform plan` antes de `apply`
- Para produção, usar remote state no S3
- Habilitar versionamento no S3 para disaster recovery

## 🤝 Próximos Passos

1. ✅ Executar `terraform init`
2. ✅ Executar `terraform plan`
3. ✅ Executar `terraform apply`
4. ✅ Testar endpoint ALB
5. ✅ Configurar GitHub Actions
6. ✅ Push para develop e monitorar deploy automático
