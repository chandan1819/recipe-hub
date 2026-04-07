variable "project_name" { type = string }
variable "environment" { type = string }
variable "domain_name" { type = string }
variable "cloudfront_distribution_domain" { type = string }
variable "cloudfront_distribution_id" { type = string }

# Hosted Zone (assumes domain is already registered)
data "aws_route53_zone" "main" {
  name         = var.domain_name
  private_zone = false
}

# A record pointing to CloudFront
resource "aws_route53_record" "main" {
  zone_id = data.aws_route53_zone.main.zone_id
  name    = var.domain_name
  type    = "A"

  alias {
    name                   = var.cloudfront_distribution_domain
    zone_id                = "Z2FDTNDATAQYW2" # CloudFront hosted zone ID (global constant)
    evaluate_target_health = false
  }
}

# www redirect
resource "aws_route53_record" "www" {
  zone_id = data.aws_route53_zone.main.zone_id
  name    = "www.${var.domain_name}"
  type    = "A"

  alias {
    name                   = var.cloudfront_distribution_domain
    zone_id                = "Z2FDTNDATAQYW2"
    evaluate_target_health = false
  }
}

output "zone_id" { value = data.aws_route53_zone.main.zone_id }
output "name_servers" { value = data.aws_route53_zone.main.name_servers }
