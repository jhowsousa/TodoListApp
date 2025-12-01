# VPC Module
module "vpc" {
  source = "../../modules/vpc"

  app_name              = var.app_name
  vpc_cidr              = var.vpc_cidr
  public_subnet_cidrs   = ["10.0.1.0/24", "10.0.2.0/24"]
  private_subnet_cidrs  = ["10.0.11.0/24", "10.0.12.0/24"]
}

# ALB Module
module "alb" {
  source = "../../modules/alb"

  app_name            = var.app_name
  vpc_id              = module.vpc.vpc_id
  public_subnet_ids   = module.vpc.public_subnet_ids
}

# RDS Module
module "rds" {
  source = "../../modules/rds"

  app_name               = var.app_name
  vpc_id                 = module.vpc.vpc_id
  private_subnet_ids     = module.vpc.private_subnet_ids
  ecs_security_group_id  = module.ecs.ecs_security_group_id
  db_name                = var.db_name
  db_username            = var.db_username
  db_password            = var.db_password
}

# ECS Module
module "ecs" {
  source = "../../modules/ecs"

  app_name                   = var.app_name
  vpc_id                     = module.vpc.vpc_id
  private_subnet_ids         = module.vpc.private_subnet_ids
  alb_security_group_id      = module.alb.alb_sg_id
  backend_target_group_arn   = module.alb.backend_target_group_arn
  frontend_target_group_arn  = module.alb.frontend_target_group_arn
  alb_dns_name               = module.alb.alb_dns_name
  aws_region                 = var.aws_region
  aws_account_id             = var.aws_account_id
}

# SSM Parameters para credenciais do banco
resource "aws_ssm_parameter" "database_url" {
  name  = "/${var.app_name}/database-url"
  type  = "SecureString"
  value = "postgresql://${var.db_username}:${urlencode(var.db_password)}@${module.rds.db_address}:5432/${var.db_name}"

  tags = {
    Name = "${var.app_name}-database-url"
  }
}
