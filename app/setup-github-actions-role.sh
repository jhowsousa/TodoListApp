#!/bin/bash

# Script para configurar IAM Role para GitHub Actions
# Uso: ./setup-github-actions-role.sh

set -e

ACCOUNT_ID="455656516575"
REGION="us-east-1"
ROLE_NAME="github-actions-role"
GITHUB_ORG="jhowsousa"
GITHUB_REPO="TodoListApp"

echo "🔧 Configurando GitHub Actions IAM Role..."
echo "Account ID: $ACCOUNT_ID"
echo "Região: $REGION"

# 1. Criar policy document
cat > /tmp/github-actions-policy.json << 'EOF'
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
      "Resource": "arn:aws:ecr:*:ACCOUNT_ID:repository/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "ec2:*",
        "rds:*",
        "ecs:*",
        "elasticloadbalancing:*",
        "iam:GetRole",
        "iam:PassRole",
        "ssm:*",
        "cloudwatch:*",
        "logs:*"
      ],
      "Resource": "*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "s3:*"
      ],
      "Resource": [
        "arn:aws:s3:::*todolistapp*",
        "arn:aws:s3:::*todolistapp*/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:*"
      ],
      "Resource": "arn:aws:dynamodb:*:ACCOUNT_ID:table/*todolistapp*"
    }
  ]
}
EOF

# Substituir ACCOUNT_ID no policy
sed -i "s/ACCOUNT_ID/$ACCOUNT_ID/g" /tmp/github-actions-policy.json

# 2. Criar assume role policy para GitHub
cat > /tmp/github-assume-role-policy.json << EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::$ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
        },
        "StringLike": {
          "token.actions.githubusercontent.com:sub": "repo:$GITHUB_ORG/$GITHUB_REPO:*"
        }
      }
    }
  ]
}
EOF

echo "📋 Criando IAM Role: $ROLE_NAME"

# 3. Criar role
aws iam create-role \
  --role-name "$ROLE_NAME" \
  --assume-role-policy-document file:///tmp/github-assume-role-policy.json \
  --description "Role for GitHub Actions CI/CD" \
  --region "$REGION" 2>/dev/null || echo "Role já existe, atualizando..."

# 4. Atualizar assume role policy
aws iam update-assume-role-policy \
  --role-name "$ROLE_NAME" \
  --policy-document file:///tmp/github-assume-role-policy.json \
  --region "$REGION"

# 5. Criar e anexar policy
POLICY_NAME="${ROLE_NAME}-policy"

echo "📋 Criando Policy: $POLICY_NAME"

aws iam put-role-policy \
  --role-name "$ROLE_NAME" \
  --policy-name "$POLICY_NAME" \
  --policy-document file:///tmp/github-actions-policy.json \
  --region "$REGION"

# 6. Obter ARN da role
ROLE_ARN=$(aws iam get-role --role-name "$ROLE_NAME" --query 'Role.Arn' --output text)

echo ""
echo "✅ Configuração concluída!"
echo ""
echo "📌 Role ARN:"
echo "   $ROLE_ARN"
echo ""
echo "🔐 Adicione aos GitHub Secrets:"
echo "   Nenhum secret adicional necessário para OIDC (mais seguro)"
echo "   Apenas DB_PASSWORD é necessário"
echo ""
echo "💾 Arquivo de policy criado em: /tmp/github-actions-policy.json"
echo "💾 Arquivo assume policy criado em: /tmp/github-assume-role-policy.json"

# Limpeza
rm -f /tmp/github-actions-policy.json /tmp/github-assume-role-policy.json
