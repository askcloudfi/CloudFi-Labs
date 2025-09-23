# Deployment Guide: Vercel-Only Deployment (Frontend + Backend)

This guide explains how to deploy the CloudFi application with both frontend and backend on Vercel.

## Prerequisites

1. GitHub/GitLab accounts with your CloudFi repository
2. Vercel account (free tier available)
3. MySQL database (can be hosted on Railway, PlanetScale, or other providers)

## Project Structure for Vercel Deployment

For deploying both frontend and backend on Vercel, we'll use a monorepo approach:

```
CloudFi-Labs/
├── apps/
│   ├── frontend/          # Next.js frontend
│   └── backend/           # Node.js/Express backend
├── packages/
│   └── shared/            # Shared code
├── vercel.json            # Root Vercel configuration
└── package.json           # Root package.json
```

## Root Configuration

### 1. Create a root vercel.json file

Create this file in the root directory:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "apps/frontend/package.json",
      "use": "@vercel/next",
      "config": {
        "includeFiles": ["apps/frontend/next.config.js"]
      }
    },
    {
      "src": "apps/backend/index.ts",
      "use": "@vercel/node",
      "config": {
        "includeFiles": ["apps/backend/**"]
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "apps/backend/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "apps/frontend/$1"
    }
  ]
}
```

### 2. Update root package.json

Ensure your root package.json has the correct workspaces configuration:

```json
{
  "name": "cloudfi-labs",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev --workspace=frontend\" \"npm run dev --workspace=backend\"",
    "build": "npm run build --workspace=frontend && npm run build --workspace=backend",
    "start": "concurrently \"npm run start --workspace=frontend\" \"npm run start --workspace=backend\""
  }
}
```

## Frontend Configuration

### Environment Variables

#### Production Environment

Update `apps/frontend/.env.production`:

```
# Production environment variables for Vercel deployment
NEXT_PUBLIC_API_URL=https://cloud-fi-labs-backend.vercel.app
NEXT_PUBLIC_GRAPHQL_URL=https://cloud-fi-labs-backend.vercel.app/graphql
NODE_ENV=production
```

#### Development Environment

Create `apps/frontend/.env.local`:

```
# Development environment variables for local development
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:8000/graphql
NODE_ENV=development
```

#### Example Environment

Create `apps/frontend/.env.local.example`:

```
# Example environment variables for local development
# Copy this file to .env.local and update the values

NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:8000/graphql
NODE_ENV=development
```

### Next.js Configuration

Ensure `apps/frontend/next.config.js` has the correct configuration:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  eslint: {
    dirs: ['src'],
  },
  // Enable output tracing for proper deployment on Vercel
  output: 'standalone',
  // Only apply rewrites in development
  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/api/:path*',
          destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/:path*`,
        },
      ];
    }
    return [];
  },
}

module.exports = nextConfig
```

## Backend Configuration

### Environment Variables

#### Production Environment

Update `apps/backend/.env.production`:

```
# Production environment variables for Vercel deployment
DATABASE_URL=your-production-database-url
JWT_SECRET=gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://cloud-fi-labs-frontend.vercel.app
```

#### Development Environment

Update `apps/backend/.env`:

```
# CloudFi Labs Backend Environment Variables for Vercel Deployment

# Server Configuration
PORT=3000
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000

# API Configuration
API_VERSION=v1
API_PREFIX=/api

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
JWT_SECRET=gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ
JWT_EXPIRE=90d

# Database Configuration (for future use)
# DATABASE_URL=mongodb://localhost:27017/cloudfi-labs
# DATABASE_NAME=cloudfi_labs

# Redis Configuration (for future use)
# REDIS_URL=redis://localhost:6379

# Email Configuration (for future use)
# EMAIL_FROM=noreply@cloudfi-labs.com
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-email-password

# Logging
LOG_LEVEL=info
LOG_FORMAT=combined

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,application/pdf
```

#### Example Environment

Update `apps/backend/.env.example`:

```
# CloudFi Labs Backend Environment Variables for Vercel Deployment

# Server Configuration
PORT=3000
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000

# API Configuration
API_VERSION=v1
API_PREFIX=/api

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
JWT_SECRET=gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ
JWT_EXPIRE=90d

# Database Configuration (for future use)
# DATABASE_URL=mongodb://localhost:27017/cloudfi-labs
# DATABASE_NAME=cloudfi_labs

# Redis Configuration (for future use)
# REDIS_URL=redis://localhost:6379

# Email Configuration (for future use)
# EMAIL_FROM=noreply@cloudfi-labs.com
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-email-password

# Logging
LOG_LEVEL=info
LOG_FORMAT=combined

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,application/pdf
```

### Create Vercel Backend Entry Point

Create `apps/backend/index.ts` as the entry point for Vercel:

```typescript
import app from './src/index';

export default app;
```

### Update Backend Package.json

Update `apps/backend/package.json` to include Vercel-specific configurations:

```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "CloudFi Labs Backend API",
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "vercel-build": "npm run build"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

## Database Setup

Since we're deploying on Vercel, you'll need an external MySQL database. Here are some options:

### Option 1: Railway MySQL (Recommended)
1. Create a new Railway project
2. Add a MySQL database
3. Get the connection string
4. Add it as `DATABASE_URL` in your Vercel environment variables

### Option 2: PlanetScale
1. Create a free PlanetScale database
2. Get the connection string
3. Add it as `DATABASE_URL` in your Vercel environment variables

## Environment Variables Setup in Vercel

### Frontend Environment Variables

In your Vercel project settings:
1. Go to your frontend project
2. Navigate to Settings → Environment Variables
3. Add:
   - `NEXT_PUBLIC_API_URL` = `https://cloud-fi-labs-backend.vercel.app`
   - `NEXT_PUBLIC_GRAPHQL_URL` = `https://cloud-fi-labs-backend.vercel.app/graphql`

### Backend Environment Variables

In your Vercel project settings:
1. Go to your backend project
2. Navigate to Settings → Environment Variables
3. Add:
   - `DATABASE_URL` = `your-production-database-url`
   - `JWT_SECRET` = `gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ`
   - `PORT` = `3000`
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = `https://cloud-fi-labs-frontend.vercel.app`

## Deployment Process

### 1. Deploy Frontend

1. Go to [vercel.com](https://vercel.com) and create a new project
2. Import your frontend repository
3. Set the root directory to `apps/frontend`
4. Deploy

### 2. Deploy Backend

1. Go to [vercel.com](https://vercel.com) and create a new project
2. Import your backend repository
3. Set the root directory to `apps/backend`
4. Deploy

## Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**:
   - Check that variables are set in the correct Vercel projects
   - Ensure variable names match exactly
   - Restart services after updating environment variables

2. **CORS Errors**:
   - Verify `FRONTEND_URL` is correctly set in the backend environment variables
   - Check that the frontend URL matches exactly

3. **API Connection Issues**:
   - Ensure `NEXT_PUBLIC_API_URL` in frontend matches your backend URL
   - Check that both services are deployed and running

4. **Build Failures**:
   - Check build logs in Vercel
   - Ensure all dependencies are correctly specified
   - Verify Node.js versions match requirements

## Monitoring and Scaling

### Vercel Features

- Automatic scaling based on traffic
- Performance analytics in the dashboard
- Custom domain support with automatic SSL
- Serverless functions with pay-per-use pricing

### Database Scaling

- Choose a database provider that scales with your needs
- Monitor database connection limits
- Implement connection pooling if needed

This deployment setup provides a fully serverless solution on Vercel with external database hosting.