# =============================================================================
# TasteCraft AWS Infrastructure
# Orchestrates all modules: VPC, ECS, RDS, S3, CloudFront, Route53
# =============================================================================

# --- Networking ---
module "vpc" {
  source       = "./modules/vpc"
  project_name = var.project_name
  environment  = var.environment
  aws_region   = var.aws_region
}

# --- Storage ---
module "s3" {
  source       = "./modules/s3"
  project_name = var.project_name
  environment  = var.environment
}

# --- Compute (ECS Fargate) ---
module "ecs" {
  source             = "./modules/ecs"
  project_name       = var.project_name
  environment        = var.environment
  aws_region         = var.aws_region
  vpc_id             = module.vpc.vpc_id
  public_subnet_ids  = module.vpc.public_subnet_ids
  private_subnet_ids = module.vpc.private_subnet_ids
  task_cpu           = var.ecs_task_cpu
  task_memory        = var.ecs_task_memory
  desired_count      = var.ecs_desired_count
  db_endpoint        = module.rds.db_endpoint
  db_name            = var.db_name
  db_username        = var.db_username
  db_password        = var.db_password
}

# --- Database (RDS PostgreSQL) ---
module "rds" {
  source                = "./modules/rds"
  project_name          = var.project_name
  environment           = var.environment
  vpc_id                = module.vpc.vpc_id
  private_subnet_ids    = module.vpc.private_subnet_ids
  db_name               = var.db_name
  db_username           = var.db_username
  db_password           = var.db_password
  instance_class        = var.db_instance_class
  ecs_security_group_id = module.ecs.ecs_security_group_id
}

# --- CDN (CloudFront) ---
module "cloudfront" {
  source                 = "./modules/cloudfront"
  project_name           = var.project_name
  environment            = var.environment
  frontend_bucket_domain = module.s3.frontend_bucket_domain
  frontend_bucket_arn    = module.s3.frontend_bucket_arn
  media_bucket_domain    = module.s3.media_bucket_domain
  media_bucket_arn       = module.s3.media_bucket_arn
  alb_dns_name           = module.ecs.alb_dns_name
}

# --- DNS (Route53) --- Uncomment when domain is available
# module "route53" {
#   source                         = "./modules/route53"
#   project_name                   = var.project_name
#   environment                    = var.environment
#   domain_name                    = var.domain_name
#   cloudfront_distribution_domain = module.cloudfront.distribution_domain
#   cloudfront_distribution_id     = module.cloudfront.distribution_id
# }
