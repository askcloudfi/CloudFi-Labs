# Deployment Guide: Vercel (Frontend) + Railway (Backend)

This guide explains how to deploy the CloudFi application using Vercel for the frontend and Railway for the backend.

## Prerequisites

1. GitHub/GitLab accounts with your CloudFi repository
2. Vercel account (free tier available)
3. Railway account (free tier available)

## Frontend Deployment (Vercel)

### Configuration Files

The following files have been added/modified for Vercel deployment:

1. `apps/frontend/vercel.json` - Vercel configuration file
2. `apps/frontend/next.config.js` - Updated Next.js configuration with:
   - `output: 'standalone'` for optimized deployment
   - Conditional API rewrites for development only
3. `apps/frontend/.env.production` - Production environment variables template

### Deployment Steps

1. Go to [vercel.com](https://vercel.com) and sign up/sign in
2. Click "New Project"
3. Import your Git repository (GitHub/GitLab)
4. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

5. Add environment variables in the Vercel dashboard:
   - Go to your project settings → Environment Variables
   - Add:
     - `NEXT_PUBLIC_API_URL` = `https://your-backend-url.railway.app`
     - `NEXT_PUBLIC_GRAPHQL_URL` = `https://your-backend-url.railway.app/graphql`

6. Click "Deploy"

## Backend Deployment (Railway)

### Configuration Files

The following files have been added for Railway deployment:

1. `apps/backend/railway.json` - Railway configuration file
2. `apps/backend/.env.production` - Production environment variables template

### Deployment Steps

1. Go to [railway.app](https://railway.app) and sign up/sign in
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Choose "Configure for a new service"
5. Select the service directory as `apps/backend`
6. Railway will automatically detect this is a Node.js project

### Environment Variables

In your Railway project, go to the service settings and add these environment variables:

- `NODE_ENV` = `production`
- `PORT` = `8000` (Railway will inject this automatically)
- `DATABASE_URL` = `your-production-database-url`
- `JWT_SECRET` = `gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ`
- `FRONTEND_URL` = `https://your-frontend-domain.vercel.app`

### Database Setup

1. In Railway, click "New" → "Database" → "MySQL"
2. Railway will provision a MySQL database
3. Get the connection string from the database settings
4. Add this as `DATABASE_URL` in your backend environment variables

## Required Changes for Deployment

### 1. Update Environment Variables

Before deploying, you need to update the placeholder values in the environment files:

**Frontend (`apps/frontend/.env.production`):**
```
NEXT_PUBLIC_API_URL=https://your-backend-service-production.up.railway.app
NEXT_PUBLIC_GRAPHQL_URL=https://your-backend-service-production.up.railway.app/graphql
```

**Backend (`apps/backend/.env.production`):**
```
DATABASE_URL=mysql://user:password@host:port/database
JWT_SECRET=gZm3K$9xvP@2sR#7nL&5jH!4dF*8kM%6wQ^1tYbUeI0aC3oJ
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### 2. Update CORS Configuration

The backend is already configured to use the `FRONTEND_URL` environment variable for CORS. Ensure this is set correctly in Railway.

### 3. Database Migration (if applicable)

If your application requires database migrations, you'll need to run them after deployment:

1. Connect to your Railway database
2. Run your migration scripts
3. Or set up a migration script in your Railway deployment pipeline

## Automated CI/CD

Both Vercel and Railway provide automated CI/CD:

- **Vercel**: Automatically builds and deploys on every Git push to the main branch
- **Railway**: Automatically builds and deploys on every Git push to the main branch

## Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**:
   - Check that variables are set in the platform dashboards, not in the .env files
   - Restart services after updating environment variables

2. **CORS Errors**:
   - Verify `FRONTEND_URL` is correctly set in Railway
   - Check that the frontend URL matches exactly

3. **API Connection Issues**:
   - Ensure `NEXT_PUBLIC_API_URL` in Vercel matches your Railway backend URL
   - Check that both services are deployed and running

4. **Build Failures**:
   - Check build logs in both platforms
   - Ensure all dependencies are correctly specified
   - Verify Node.js versions match requirements

## Monitoring and Scaling

### Vercel
- Automatic scaling based on traffic
- Performance analytics in the dashboard
- Custom domain support with automatic SSL

### Railway
- Adjust instance size (CPU, RAM) in service settings
- Enable auto-scaling if needed
- Configure multiple replicas for high availability

This deployment setup provides a robust, scalable solution for your CloudFi application with minimal ongoing maintenance.