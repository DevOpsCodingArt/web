# Deployment Guide - Gynecology Clinic Admin Dashboard

## Overview

This guide covers various deployment options for the Clinic Admin Dashboard. Choose the option that best fits your infrastructure and requirements.

## Table of Contents

1. [Local Development](#local-development)
2. [Heroku Deployment](#heroku-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Vercel/Netlify Deployment](#vercelnnetlify-deployment)
5. [AWS Deployment](#aws-deployment)
6. [DigitalOcean Deployment](#digitalocean-deployment)
7. [Environment Configuration](#environment-configuration)

## Local Development

### Prerequisites

- Node.js 14+
- npm or yarn

### Setup

1. Clone the repository

```bash
cd clinic-admin-dashboard
```

2. Install dependencies

```bash
npm install
```

3. Create `.env` file

```bash
cp .env.example .env
```

4. Add your Supabase credentials to `.env`

5. Build Tailwind CSS

```bash
npm run build
```

6. Start development server

```bash
npm run dev
```

Access at `http://localhost:3000`

## Heroku Deployment

### Prerequisites

- Heroku account
- Heroku CLI installed

### Deployment Steps

1. **Create Heroku app**

```bash
heroku create your-clinic-app
```

2. **Set environment variables**

```bash
heroku config:set SUPABASE_URL=your-supabase-url
heroku config:set SUPABASE_KEY=your-supabase-key
heroku config:set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
heroku config:set NODE_ENV=production
```

3. **Create Procfile** (if not exists)

```
web: npm start
```

4. **Add build script to package.json**

```json
"scripts": {
  "build": "tailwindcss -i ./public/css/input.css -o ./public/css/styles.css",
  "start": "node server.js"
}
```

5. **Deploy**

```bash
git push heroku main
```

6. **View logs**

```bash
heroku logs --tail
```

## Docker Deployment

### Create Dockerfile

```dockerfile
# Build stage
FROM node:16-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Runtime stage
FROM node:16-alpine
WORKDIR /app

# Install Tailwind CSS build tools
RUN apk add --no-cache python3 g++ make

COPY --from=builder /app/node_modules ./node_modules
COPY . .

# Build Tailwind CSS
RUN npm install -D tailwindcss && npm run build

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "server.js"]
```

### Create .dockerignore

```
node_modules
npm-debug.log
.env.local
.git
.DS_Store
public/css/styles.css
```

### Build and Run

```bash
# Build image
docker build -t clinic-dashboard:latest .

# Run container
docker run -p 3000:3000 \
  -e SUPABASE_URL=your-supabase-url \
  -e SUPABASE_KEY=your-supabase-key \
  -e SUPABASE_SERVICE_ROLE_KEY=your-service-role-key \
  clinic-dashboard:latest
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: "3.8"

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_KEY=${SUPABASE_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
    restart: always
```

Run with:

```bash
docker-compose up -d
```

## Vercel/Netlify Deployment

### Prerequisites

- GitHub repository
- Vercel or Netlify account

### For Vercel

1. **Create vercel.json**

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "env": {
    "SUPABASE_URL": "@supabase_url",
    "SUPABASE_KEY": "@supabase_key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase_service_role_key"
  }
}
```

2. **Connect GitHub repository to Vercel**
   - Go to vercel.com/dashboard
   - Click "New Project"
   - Select your repository
   - Configure environment variables
   - Deploy

### For Netlify

1. **Create netlify.toml**

```toml
[build]
  command = "npm run build"
  publish = "public"

[env]
  SUPABASE_URL = "your-supabase-url"
  SUPABASE_KEY = "your-supabase-key"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. **Deploy**
   - Push to GitHub
   - Connect to Netlify
   - Set environment variables
   - Deploy

## AWS Deployment

### Option 1: Elastic Beanstalk

1. **Install EB CLI**

```bash
pip install awseb-cli
```

2. **Initialize EB**

```bash
eb init -p node.js-16 clinic-dashboard
```

3. **Create environment**

```bash
eb create clinic-dashboard-prod
```

4. **Set environment variables**

```bash
eb setenv SUPABASE_URL=... SUPABASE_KEY=... SUPABASE_SERVICE_ROLE_KEY=...
```

5. **Deploy**

```bash
eb deploy
```

### Option 2: EC2

1. **Launch EC2 instance** (Ubuntu 20.04 LTS)

2. **Connect and setup**

```bash
sudo apt update
sudo apt install nodejs npm -y
git clone your-repo
cd clinic-admin-dashboard
npm install
npm run build
```

3. **Install PM2** (process manager)

```bash
sudo npm install -g pm2
pm2 start server.js --name clinic-dashboard
pm2 startup
pm2 save
```

4. **Configure Nginx** (reverse proxy)

```bash
sudo apt install nginx -y
```

Create `/etc/nginx/sites-available/clinic`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/clinic /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## DigitalOcean Deployment

### Using App Platform

1. **Create App** on DigitalOcean App Platform
2. **Connect GitHub repository**
3. **Configure build command**: `npm run build`
4. **Configure start command**: `npm start`
5. **Add environment variables**
6. **Deploy**

### Using Droplet

1. **Create Droplet** (Ubuntu 20.04 LTS)
2. **SSH into droplet**
3. **Follow EC2 instructions above** (same setup for Ubuntu)
4. **Configure Nginx**
5. **Install SSL certificate** with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot certonly --standalone -d your-domain.com
sudo certbot renew --dry-run
```

## Environment Configuration

### Production Environment Variables

```bash
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Server
NODE_ENV=production
PORT=3000

# Optional
LOG_LEVEL=info
CORS_ORIGIN=https://your-domain.com
```

### Security Best Practices

1. **Never commit `.env` files**
2. **Use environment variables** for all secrets
3. **Rotate keys regularly**
4. **Enable HTTPS** (use Let's Encrypt)
5. **Use strong database passwords**
6. **Enable Supabase RLS policies**
7. **Set CORS properly**
8. **Use environment-specific URLs**

### Health Check Endpoint

Add to `server.js`:

```javascript
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});
```

## Monitoring & Logging

### PM2 Monitoring

```bash
pm2 monit
pm2 logs clinic-dashboard
```

### Log Aggregation

For production, consider:

- Sentry (error tracking)
- LogRocket (session replay)
- Loggly (log aggregation)
- ELK Stack (self-hosted)

### Performance Monitoring

```bash
# Install PM2 Plus
pm2 plus

# Get real-time metrics
pm2 web
```

## Scaling Considerations

1. **Horizontal Scaling**

   - Use load balancer
   - Run multiple instances
   - Use PM2 cluster mode

2. **Database Optimization**

   - Add indexes
   - Enable caching
   - Use connection pooling

3. **CDN**

   - Serve static files from CDN
   - Cache HTML/CSS/JS

4. **Caching**
   - Client-side caching
   - Server-side caching (Redis)
   - Browser caching headers

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: "16"

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-clinic-app"
          heroku_email: "your-email@example.com"
```

## Troubleshooting

### Build Failures

```bash
# Clear build cache
npm cache clean --force

# Rebuild dependencies
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Connection Issues

```bash
# Test Supabase connectivity
curl -i https://your-project.supabase.co/rest/v1/
```

### Memory Issues

```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 npm start
```

## Support & Resources

- [Supabase Docs](https://supabase.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/nodejs-performance/)

---

Last updated: October 2024
