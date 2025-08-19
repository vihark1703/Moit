# MOIT Exam Genius - Deployment Guide

## 📋 Table of Contents
- [Overview](#overview)
- [Environment Setup](#environment-setup)
- [Local Development](#local-development)
- [Production Deployment](#production-deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring & Maintenance](#monitoring--maintenance)
- [Troubleshooting](#troubleshooting)

## 🔍 Overview

This guide covers the complete deployment process for MOIT Exam Genius, from local development setup to production deployment on various cloud platforms.

### Deployment Strategies
- **Local Development**: Docker Compose for full stack
- **Staging**: Automated deployments for testing
- **Production**: Multi-cloud support (AWS, Railway, Supabase)
- **CI/CD**: GitHub Actions for automated deployments

## 🛠️ Environment Setup

### Prerequisites
```bash
# Required software
Node.js 20+
Docker & Docker Compose
Git
PostgreSQL 15+ (for local development)
Redis 7+ (for local development)

# Recommended tools
VS Code with extensions
Postman for API testing
DBeaver for database management
```

### Environment Variables
Create `.env` files for each environment:

#### `.env.local` (Development)
```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/moit_exam_genius_dev"
REDIS_URL="redis://localhost:6379"

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
CLERK_WEBHOOK_SECRET="whsec_..."

# AI Services
OPENAI_API_KEY="sk-..."
OPENAI_ORG_ID="org-..."

# File Storage
AWS_ACCESS_KEY_ID="AKIA..."
AWS_SECRET_ACCESS_KEY="..."
AWS_S3_BUCKET="moit-exam-genius-dev"
AWS_REGION="us-east-1"

# Application
NODE_ENV="development"
PORT=3000
BACKEND_PORT=3001
FRONTEND_URL="http://localhost:3000"
BACKEND_URL="http://localhost:3001"

# Email
POSTMARK_SERVER_TOKEN="..."
FROM_EMAIL="noreply@moit-exam-genius.com"

# Analytics
SENTRY_DSN="https://..."
ANALYTICS_API_KEY="..."
```

#### `.env.staging` (Staging)
```bash
# Database
DATABASE_URL="postgresql://..."
REDIS_URL="redis://..."

# Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_live_..."
CLERK_SECRET_KEY="sk_live_..."

# Production URLs
FRONTEND_URL="https://staging.moit-exam-genius.com"
BACKEND_URL="https://api-staging.moit-exam-genius.com"

# ... other production-like settings
```

#### `.env.production` (Production)
```bash
# Production database
DATABASE_URL="postgresql://..."
REDIS_URL="redis://..."

# Production authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_live_..."
CLERK_SECRET_KEY="sk_live_..."

# Production URLs
FRONTEND_URL="https://moit-exam-genius.com"
BACKEND_URL="https://api.moit-exam-genius.com"

# Production file storage
AWS_S3_BUCKET="moit-exam-genius-prod"

# ... production settings
```

## 💻 Local Development

### Quick Start with Docker Compose
```bash
# Clone the repository
git clone https://github.com/yourusername/moit-exam-genius.git
cd moit-exam-genius

# Copy environment file
cp .env.example .env.local

# Start all services
docker-compose up -d

# Run database migrations
npm run db:migrate

# Seed initial data
npm run db:seed

# Start development servers
npm run dev
```

### Manual Setup
```bash
# Install dependencies
npm install
cd backend && npm install && cd ..

# Setup database
createdb moit_exam_genius_dev
npm run db:migrate
npm run db:seed

# Start Redis
redis-server

# Start backend
cd backend && npm run dev

# Start frontend (new terminal)
npm run dev
```

### Docker Compose Configuration
```yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@db:5432/moit_exam_genius
      - REDIS_URL=redis://redis:6379
    volumes:
      - ./backend:/app
      - /app/node_modules
    depends_on:
      - db
      - redis

  db:
    image: postgres:15
    environment:
      POSTGRES_DB: moit_exam_genius
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

## 🚀 Production Deployment

### Railway Deployment (Recommended)

#### Frontend Deployment
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Create new project
railway init

# Deploy frontend
railway up

# Set environment variables
railway variables set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
railway variables set CLERK_SECRET_KEY=sk_live_...
# ... set all production variables

# Connect custom domain
railway domain add moit-exam-genius.com
```

#### Backend Deployment
```bash
# Create backend service
railway init --template backend

# Deploy backend
cd backend && railway up

# Set backend environment variables
railway variables set DATABASE_URL=postgresql://...
railway variables set REDIS_URL=redis://...
# ... set all backend variables

# Connect domain
railway domain add api.moit-exam-genius.com
```

### AWS Deployment

#### Using AWS App Runner
```yaml
# apprunner.yaml
version: 1.0
runtime: nodejs16
build:
  commands:
    build:
      - npm install
      - npm run build
  env:
    - NODE_ENV=production
run:
  runtime-version: 16
  command: npm start
  network:
    port: 3000
    env:
      - PORT
  env:
    - NODE_ENV
    - DATABASE_URL
    - REDIS_URL
```

#### Using Elastic Beanstalk
```bash
# Install EB CLI
pip install awsebcli

# Initialize application
eb init moit-exam-genius

# Create environment
eb create production

# Deploy
eb deploy

# Set environment variables
eb setenv NODE_ENV=production DATABASE_URL=postgresql://...
```

### Supabase Deployment

#### Frontend on Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel

# Set environment variables in Vercel dashboard
# Connect custom domain
```

#### Backend Setup
```javascript
// supabase/functions/api/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  // Your API logic here
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_ANON_KEY') ?? '',
  )

  // Handle requests
  return new Response(
    JSON.stringify({ message: "Hello from MOIT Exam Genius API" }),
    {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    },
  )
})
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: |
          npm ci
          cd backend && npm ci
      
      - name: Run tests
        run: |
          npm run test
          cd backend && npm run test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
          REDIS_URL: redis://localhost:6379
      
      - name: Build frontend
        run: npm run build
      
      - name: Build backend
        run: cd backend && npm run build

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: ${{ secrets.CLERK_PUBLISHABLE_KEY }}
      
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          railway up --service frontend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: cd backend && npm ci
      
      - name: Build
        run: cd backend && npm run build
      
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          cd backend && railway up --service backend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-database:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Run migrations
        run: |
          npm install -g @railway/cli
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          railway run --service backend npm run db:migrate
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

### Staging Deployment
```yaml
# .github/workflows/staging.yml
name: Deploy to Staging

on:
  push:
    branches: [develop]

jobs:
  deploy-staging:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Staging
        run: |
          # Deploy to staging environment
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          railway up --service staging-frontend
          cd backend && railway up --service staging-backend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## 📊 Monitoring & Maintenance

### Health Checks
```javascript
// backend/routes/health.js
export const healthCheck = async (req, res) => {
  try {
    // Check database connection
    await db.raw('SELECT 1');
    
    // Check Redis connection
    await redis.ping();
    
    // Check external services
    const aiServiceStatus = await checkAIService();
    const storageStatus = await checkFileStorage();
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: 'up',
        redis: 'up',
        aiService: aiServiceStatus,
        storage: storageStatus
      }
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message
    });
  }
};
```

### Monitoring Setup
```yaml
# monitoring/docker-compose.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana_data:/var/lib/grafana

  alertmanager:
    image: prom/alertmanager
    ports:
      - "9093:9093"
    volumes:
      - ./alertmanager.yml:/etc/alertmanager/alertmanager.yml

volumes:
  grafana_data:
```

### Backup Strategy
```bash
#!/bin/bash
# scripts/backup.sh

# Database backup
pg_dump $DATABASE_URL > "backup-$(date +%Y%m%d-%H%M%S).sql"

# Upload to S3
aws s3 cp backup-*.sql s3://moit-backups/database/

# File storage backup
aws s3 sync s3://moit-exam-genius-prod s3://moit-backups/files/

# Cleanup old backups (keep 30 days)
find . -name "backup-*.sql" -mtime +30 -delete
```

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check database connectivity
psql $DATABASE_URL -c "SELECT version();"

# Check connection pool
SELECT * FROM pg_stat_activity WHERE application_name = 'moit-exam-genius';

# Reset connections
SELECT pg_terminate_backend(pid) FROM pg_stat_activity 
WHERE application_name = 'moit-exam-genius';
```

#### Redis Connection Issues
```bash
# Test Redis connection
redis-cli ping

# Check Redis memory usage
redis-cli info memory

# Clear Redis cache
redis-cli flushall
```

#### Application Logs
```bash
# View application logs (Railway)
railway logs --service frontend
railway logs --service backend

# View logs (Docker)
docker-compose logs -f frontend
docker-compose logs -f backend

# View logs (PM2)
pm2 logs moit-exam-genius
```

### Performance Issues
```bash
# Check database performance
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC LIMIT 10;

# Check application metrics
curl http://localhost:3001/metrics

# Memory usage
free -h
df -h
```

### Rollback Procedures
```bash
# Rollback deployment (Railway)
railway rollback --service frontend
railway rollback --service backend

# Rollback database migration
npm run db:rollback

# Rollback to previous Git commit
git revert HEAD
git push origin main
```

## 📈 Scaling Considerations

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Run load tests
artillery quick --count 100 --num 10 https://api.moit-exam-genius.com/health

# Custom test scenario
artillery run load-test.yml
```

### Auto-scaling Configuration
```yaml
# auto-scaling.yml (for Kubernetes)
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: moit-exam-genius-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: moit-exam-genius-backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

## 🔐 Security Checklist

### Pre-deployment Security
- [ ] Environment variables secured
- [ ] Database credentials rotated
- [ ] SSL certificates configured
- [ ] Security headers implemented
- [ ] Rate limiting configured
- [ ] Input validation in place
- [ ] CORS properly configured
- [ ] Authentication working
- [ ] File upload restrictions
- [ ] SQL injection prevention

### Post-deployment Security
- [ ] Security monitoring active
- [ ] Log monitoring configured
- [ ] Vulnerability scanning scheduled
- [ ] Backup restoration tested
- [ ] Incident response plan ready
- [ ] SSL certificate auto-renewal
- [ ] Regular security updates
- [ ] Access logs reviewed
- [ ] Performance monitoring active

---

This deployment guide provides comprehensive instructions for deploying MOIT Exam Genius across different environments and platforms, ensuring reliable and secure operations.