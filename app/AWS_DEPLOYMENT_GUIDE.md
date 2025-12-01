# AWS Deployment Guide

## Pré-requisitos

1. **AWS Account** - Conta ativa em https://aws.amazon.com
2. **Terraform** - Instalado localmente (v1.6.0+)
3. **AWS CLI** - Instalado e configurado
4. **Docker** - Para build local das imagens

## 1. Setup de Credenciais AWS

### Opção A: IAM User com Access Keys (Simples, recomendado para testes)

1. Acesse [IAM Console](https://console.aws.amazon.com/iam/)
2. Vá para **Users** → **Create user**
   - Nome: `github-actions-user`
3. Clique no usuário criado
4. Vá para **Security credentials** → **Create access key**
   - Selecione "Third-party service"
5. Copie **Access Key ID** e **Secret Access Key**
6. Guarde em local seguro

### Opção B: OIDC (Mais seguro, recomendado para produção)

1. Acesse [IAM Console](https://console.aws.amazon.com/iam/)
2. Vá para **Identity providers** → **Add provider**
3. Selecione **OpenID Connect**
   - Provider URL: `https://token.actions.githubusercontent.com`
   - Audience: `sts.amazonaws.com`
4. Crie uma role com permissões necessárias (ver próximo passo)

## 2. IAM Permissions

### Criar Policy

1. Vá para **Policies** → **Create policy**
2. Copie e cole a policy abaixo:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ecr:GetAuthorizationToken",
        "ecr:BatchCheckLayerAvailability",
        "ecr:GetDownloadUrlForLayer",
        "ecr:PutImage",
        "ecr:InitiateLayerUpload",
        "ecr:UploadLayerPart",
        "ecr:CompleteLayerUpload",
        "ecr:DescribeRepositories",
        "ecr:ListImages"
      ],
      "Resource": "arn:aws:ecr:*:455656516575:repository/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "terraform:*"
      ],
      "Resource": "*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "ec2:*",
        "rds:*",
        "ecs:*",
        "elasticloadbalancing:*",
        "iam:*",
        "ssm:*",
        "cloudwatch:*",
        "logs:*"
      ],
      "Resource": "*"
    }
  ]
}
```

3. Salve como `github-actions-policy`
4. Anexe ao usuário/role

## 3. GitHub Secrets

1. Acesse seu repositório no GitHub
2. Vá para **Settings** → **Secrets and variables** → **Actions**
3. Crie os seguintes secrets:

### Para IAM User (Access Keys):
```
AWS_ACCESS_KEY_ID: <seu-access-key-id>
AWS_SECRET_ACCESS_KEY: <seu-secret-access-key>
DB_PASSWORD: <sua-senha-postgres-forte>
```

### Para OIDC:
```
DB_PASSWORD: <sua-senha-postgres-forte>
```

## 4. Setup Local do Terraform

### 1. Clone/Atualize o repositório
```bash
git clone https://github.com/seu-usuario/TodoListApp.git
cd TodoListApp/app
```

### 2. Configure o Terraform
```bash
cd terraform/environments/dev

# Copie o arquivo de exemplo
cp terraform.tfvars.example terraform.tfvars

# Edite com seus valores
# IMPORTANTE: Mude a db_password para algo forte!
nano terraform.tfvars
```

### 3. Inicialize o Terraform
```bash
terraform init
```

### 4. Valide a configuração
```bash
terraform plan
```

Se tudo está certo, você verá o plano de criação dos recursos.

## 5. Deploy Manual (Primeira vez)

```bash
# Ainda em terraform/environments/dev
terraform apply

# Confirme digitando "yes"
```

### Recursos criados:
- VPC com subnets públicas e privadas
- NAT Gateways para saída privada
- RDS PostgreSQL 16 (t3.micro)
- ECR Repositories (backend, frontend)
- ECS Fargate Cluster
- Application Load Balancer
- CloudWatch Logs
- IAM Roles e Policies

### Output esperado:
```
Outputs:

alb_dns_name = "todolistapp-alb-1234567890.us-east-1.elb.amazonaws.com"
ecr_backend_repository_url = "455656516575.dkr.ecr.us-east-1.amazonaws.com/todolistapp-backend"
ecr_frontend_repository_url = "455656516575.dkr.ecr.us-east-1.amazonaws.com/todolistapp-frontend"
ecs_cluster_name = "todolistapp-cluster"
```

## 6. Deploy via GitHub Actions

### Branch Develop → Deploy Automático

1. Faça push para develop:
```bash
git checkout develop
git add .
git commit -m "feat: nova funcionalidade"
git push origin develop
```

2. GitHub Actions:
   - ✅ Constrói imagens Docker
   - ✅ Faz push para ECR
   - ✅ Executa `terraform apply`
   - ✅ Cria PR automática para `main`

### PR Develop → Main → Deploy de Release

1. Vá para GitHub e **Approve** a PR criada
2. **Merge** a PR para `main`
3. GitHub Actions:
   - ✅ Constrói imagens com tag de release
   - ✅ Faz push com versão
   - ✅ Executa `terraform apply` 
   - ✅ Cria Release no GitHub
   - ✅ Comenta na PR com informações de deploy

## 7. Monitorar Deployment

### CloudWatch Logs
```bash
# Ver logs da aplicação
aws logs tail /ecs/todolistapp --follow --region us-east-1
```

### ECS Tasks
```bash
# Ver tasks em execução
aws ecs list-tasks --cluster todolistapp-cluster --region us-east-1

# Ver detalhes de uma task
aws ecs describe-tasks --cluster todolistapp-cluster --tasks <task-arn> --region us-east-1
```

### ALB
```bash
# Testar endpoint
curl http://<alb-dns-name>
curl http://<alb-dns-name>/api/tarefas
```

## 8. Custos Estimados

Para o setup básico (free tier):
- **EC2/ECS Fargate**: ~$0.01/hora (elegível free tier)
- **RDS**: ~$0.018/hora (t3.micro, 20GB storage, free tier)
- **ALB**: ~$16/mês (não tem free tier)
- **NAT Gateway**: ~$45/mês (não tem free tier)
- **ECR**: ~$0.10/GB de storage

**Total estimado**: ~$60-100/mês após free tier (primeiros 12 meses)

## 9. Troubleshooting

### Erro: "terraform init" falha
```bash
# Limpe cache
rm -rf .terraform
terraform init
```

### Erro: ECR push falha
```bash
# Re-autentique
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin 455656516575.dkr.ecr.us-east-1.amazonaws.com
```

### ECS Tasks não iniciam
```bash
# Verifique logs
aws logs tail /ecs/todolistapp --follow --region us-east-1

# Verifique security groups
aws ec2 describe-security-groups --region us-east-1 | grep todolistapp
```

### RDS não conecta
```bash
# Verifique endpoint
aws rds describe-db-instances --region us-east-1 | grep Endpoint

# Teste conexão
psql -h <endpoint> -U postgres -d todolist_db
```

## 10. Destruir Infraestrutura (Limpeza)

```bash
cd terraform/environments/dev

terraform destroy

# Confirme digitando "yes"
```

## Referências

- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [ECS Fargate Documentation](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ECS_FARGATE.html)
- [GitHub Actions with AWS](https://github.com/aws-actions/configure-aws-credentials)
