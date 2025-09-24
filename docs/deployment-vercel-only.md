# Vercel-Only Deployment Guide

This guide specifically covers deploying the CloudFi Labs application using Vercel as the exclusive hosting platform.

## Frontend Deployment

The frontend application is deployed on Vercel at: https://cloud-fi-labs-frontend.vercel.app

### Configuration
- Uses the `vercel.json` file in the `apps/frontend` directory
- Automatically builds and deploys from the `main` branch
- Environment variables are configured in the Vercel dashboard

## Backend Deployment

The backend API is deployed on Vercel at: https://cloud-fi-labs-backend.vercel.app

### Configuration
- Uses the `vercel.json` file in the `apps/backend` directory
- Automatically builds and deploys from the `main` branch
- Environment variables are configured in the Vercel dashboard

## Key Benefits of Vercel Deployment

1. **Performance**: Global CDN for faster content delivery
2. **Scalability**: Automatic scaling based on demand
3. **Developer Experience**: Real-time deployment previews
4. **Integration**: Seamless GitHub integration for CI/CD
5. **Analytics**: Built-in performance and usage analytics

## Environment Variables

For production deployment, ensure the following environment variables are set in the Vercel dashboard:

### Frontend
- `NEXT_PUBLIC_API_URL`: Points to the backend deployment URL
- `NEXT_PUBLIC_VERCEL_URL`: The frontend Vercel deployment URL

### Backend
- `DATABASE_URL`: Production database connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `FRONTEND_URL`: The frontend deployment URL for CORS