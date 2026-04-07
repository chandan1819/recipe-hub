# TasteCraft — Premium Cooking Recipe Website

A production-ready cooking recipe platform built with Next.js, Express, PostgreSQL, and deployed on AWS with Terraform.

## Architecture

```
                    ┌──────────────┐
   Users ──────────▶│  CloudFront   │──────▶ S3 (Frontend)
                    │  (CDN)        │
                    └──────┬───────┘
                           │ /api/*
                    ┌──────▼───────┐
                    │     ALB       │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐        ┌──────────────┐
                    │  ECS Fargate  │───────▶│ RDS PostgreSQL│
                    │  (Backend)    │        └──────────────┘
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  S3 (Media)   │
                    └──────────────┘
```

## Tech Stack

| Layer          | Technology                          |
|----------------|-------------------------------------|
| Frontend       | Next.js 14, React 18, Tailwind CSS, Framer Motion |
| Backend        | Express.js, TypeScript, Prisma ORM  |
| Database       | PostgreSQL 16                       |
| Auth           | JWT + bcrypt                        |
| Infrastructure | AWS (ECS, RDS, S3, CloudFront, ALB) |
| IaC            | Terraform                           |
| CI/CD          | GitHub Actions                      |
| Containers     | Docker, Docker Compose              |

## Project Structure

```
code/
├── frontend/                  # Next.js frontend
│   ├── src/
│   │   ├── app/               # Pages (App Router)
│   │   │   ├── page.tsx       # Home page
│   │   │   ├── recipes/       # Recipe listing
│   │   │   ├── recipe/[slug]/ # Recipe detail
│   │   │   ├── search/        # Search + filters
│   │   │   ├── login/         # Authentication
│   │   │   ├── signup/        # Registration
│   │   │   └── profile/       # User profile + favorites
│   │   ├── components/        # Reusable UI components
│   │   │   ├── layout/        # Navbar, Footer, ThemeProvider
│   │   │   ├── recipe/        # RecipeCard
│   │   │   └── home/          # Hero, FeaturedRecipes, CuisineExplorer
│   │   ├── data/              # Sample recipe dataset (12 recipes)
│   │   ├── lib/               # Utilities, stores, API helpers
│   │   ├── types/             # TypeScript interfaces
│   │   └── styles/            # Global CSS + Tailwind
│   └── tailwind.config.ts
│
├── backend/                   # Express.js API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/          # JWT signup/login
│   │   │   ├── recipe/        # CRUD, favorites, reviews
│   │   │   ├── user/          # Profile, saved recipes
│   │   │   └── search/        # Full-text search, suggestions
│   │   ├── middleware/        # Auth, error handling
│   │   ├── config/            # App configuration
│   │   └── utils/             # Prisma client
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Seed data
│   └── Dockerfile
│
├── infrastructure/
│   ├── terraform/             # AWS Infrastructure as Code
│   │   ├── modules/
│   │   │   ├── vpc/           # VPC, subnets, NAT gateway
│   │   │   ├── ecs/           # ECS Fargate, ALB, auto-scaling
│   │   │   ├── rds/           # PostgreSQL RDS
│   │   │   ├── s3/            # Media + frontend buckets
│   │   │   ├── cloudfront/    # CDN distribution
│   │   │   └── route53/       # DNS records
│   │   ├── main.tf
│   │   ├── variables.tf
│   │   ├── outputs.tf
│   │   └── infrastructure.tf  # Module orchestration
│   └── docker/
│       └── docker-compose.yml # Local development
│
└── .github/workflows/
    ├── ci.yml                 # Lint, build, validate
    └── deploy.yml             # Deploy to AWS
```

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 16 (or use Docker)

### Option 1: Docker Compose (Recommended)

```bash
cd infrastructure/docker
docker compose up -d
```

This starts PostgreSQL, the backend API (port 4000), frontend (port 3000), and Redis.

### Option 2: Manual Setup

**1. Database**
```bash
# Start PostgreSQL (or use your own)
docker run -d --name tastecraft-db \
  -e POSTGRES_DB=tastecraft \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 postgres:16-alpine
```

**2. Backend**
```bash
cd backend
cp .env.example .env        # Edit with your database credentials
npm install
npx prisma generate
npx prisma migrate dev      # Create tables
npm run db:seed             # Seed sample data
npm run dev                 # Starts on http://localhost:4000
```

**3. Frontend**
```bash
cd frontend
npm install
npm run dev                 # Starts on http://localhost:3000
```

## Pages

| Page            | Route              | Description                                    |
|-----------------|--------------------|------------------------------------------------|
| Home            | `/`                | Hero banner, featured recipes, cuisine explorer |
| All Recipes     | `/recipes`         | Filterable grid with cuisine/category/difficulty|
| Recipe Detail   | `/recipe/[slug]`   | Full recipe with video, ingredients, steps      |
| Search          | `/search`          | Advanced search with filters and suggestions    |
| Login           | `/login`           | Email/password + OAuth login                    |
| Sign Up         | `/signup`          | Registration form                               |
| Profile         | `/profile`         | Saved/favorite recipes                          |

## API Endpoints

| Method | Endpoint                    | Description                |
|--------|-----------------------------|----------------------------|
| GET    | `/api/recipes`              | List recipes (paginated)   |
| GET    | `/api/recipes/featured`     | Featured recipes           |
| GET    | `/api/recipes/:slug`        | Single recipe by slug      |
| POST   | `/api/recipes/:id/save`     | Toggle save recipe (auth)  |
| POST   | `/api/recipes/:id/review`   | Add/update review (auth)   |
| POST   | `/api/auth/signup`          | Register new user          |
| POST   | `/api/auth/login`           | Login, returns JWT         |
| GET    | `/api/users/me`             | Current user profile (auth)|
| GET    | `/api/users/me/saved`       | Saved recipes (auth)       |
| GET    | `/api/search?q=...`         | Search recipes             |
| GET    | `/api/search/suggestions`   | Search autocomplete        |

## Features

- **Premium UI** — Epicurious-inspired design with serif typography, smooth Framer Motion animations, dark/light mode
- **Pinterest-style Grid** — Masonry layout option for recipe browsing
- **Advanced Search** — Filter by cuisine, difficulty, cooking time; full-text search across title, description, tags, ingredients
- **Video Integration** — Embedded video player on recipe detail pages
- **Favorites** — Client-side persistence with Zustand; server sync with JWT auth
- **SEO Optimized** — Server-side metadata, semantic HTML, Open Graph tags
- **Responsive** — Mobile-first design, collapsible navbar, adaptive grid layouts
- **Nutrition Info** — Per-serving nutrition breakdown on every recipe
- **Interactive Ingredients** — Checkable ingredient list for cooking along
- **Auto-scaling** — ECS Fargate with CPU-based auto-scaling (2-10 tasks)

## AWS Deployment

### Prerequisites
- AWS CLI configured
- Terraform 1.5+
- Domain registered in Route 53 (optional)

### Deploy Infrastructure

```bash
cd infrastructure/terraform
cp terraform.tfvars.example terraform.tfvars  # Edit with your values
terraform init
terraform plan
terraform apply
```

### Deploy Application

Push to `main` branch — GitHub Actions automatically:
1. Builds & pushes Docker image to ECR
2. Updates ECS service with new task definition
3. Builds frontend and syncs to S3
4. Invalidates CloudFront cache

For infrastructure changes, include `[infra]` in the commit message.

### Required GitHub Secrets

| Secret                       | Description                    |
|------------------------------|--------------------------------|
| `AWS_DEPLOY_ROLE_ARN`        | IAM role ARN for OIDC deploy   |
| `DB_PASSWORD`                | RDS database password          |
| `DB_USERNAME`                | RDS database username          |
| `API_URL`                    | Backend API URL for frontend   |
| `CLOUDFRONT_DISTRIBUTION_ID` | CloudFront distribution ID     |

## Security

- Passwords hashed with bcrypt (12 rounds)
- JWT authentication with expiry
- Input validation with Zod schemas
- Rate limiting (100 req/15 min per IP)
- Helmet security headers
- S3 buckets blocked from public access (CloudFront OAC only)
- RDS in private subnets, accessible only from ECS security group
- Encrypted storage (S3 SSE, RDS encryption at rest)

## License

MIT
