# Vercel Deployment Guide for Bizimana Fils Portfolio

## Pre-Deployment Checklist

- [x] Admin authentication system implemented
- [x] LoginModal component functional
- [x] Dashboard route protection verified
- [x] ProjectForm component created and integrated
- [x] Logo implementation across Navbar and Footer
- [x] Environment variables configured in .env
- [x] TypeScript types validated
- [x] Database schema ready

## Deployment Steps

### 1. Prepare for Deployment

```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Build the project locally to verify no errors
npm run build

# Test the build
npm run start
```

### 2. Create Vercel Project

```bash
# Login to Vercel
vercel login

# Deploy to Vercel (creates new project or links to existing)
vercel
```

When prompted:
- Project name: `bizimana-fils` (or your preference)
- Framework: `Next.js`
- Root directory: `./` (current directory)

### 3. Configure Environment Variables in Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your `bizimana-fils` project
3. Click **Settings** → **Environment Variables**
4. Add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
ADMIN_PASSWORD="*#B4r*#12@@"
NEXT_PUBLIC_ADMIN_PASSWORD="*#B4r*#12@@"
NEXT_PUBLIC_SITE_URL=https://bizimana-fils.vercel.app
```

**Important:** Replace the Supabase credentials with your actual project details from [Supabase Dashboard](https://app.supabase.com)

### 4. Get Supabase Credentials

1. Go to your Supabase project in [Supabase Dashboard](https://app.supabase.com)
2. Navigate to **Settings** → **API**
3. Copy:
   - **Project URL** → Use as `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon (public) Key** → Use as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Service Role Key** → Use as `SUPABASE_SERVICE_ROLE_KEY`

### 5. Set Environment Variables in Vercel

```bash
# Set variables from command line
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add ADMIN_PASSWORD
vercel env add NEXT_PUBLIC_ADMIN_PASSWORD
vercel env add NEXT_PUBLIC_SITE_URL
```

### 6. Deploy to Production

```bash
# Production deployment
vercel --prod
```

## Post-Deployment Verification

### 1. Test Admin Authentication
- Visit: `https://your-deployed-url.vercel.app`
- Look for "Admin Login" button in navigation
- Click "Admin Login" 
- Enter password: `*#B4r*#12@@`
- Verify dashboard access

### 2. Test Dashboard Features
- Verify "Dashboard" button appears after login
- Test Projects management
- Test new project creation with ProjectForm
- Verify image uploads work

### 3. Monitor Logs
```bash
# View deployment logs
vercel logs

# View production logs
vercel logs --prod
```

### 4. Check Health
- Verify logo displays correctly (Navbar and Footer)
- Check all navigation links work
- Test responsive design on mobile

## Troubleshooting

### Issue: Admin login not working

**Solution:** Verify environment variables are set correctly:
```bash
vercel env list
```

The `NEXT_PUBLIC_ADMIN_PASSWORD` should be exactly: `"*#B4r*#12@@"`

### Issue: Database queries failing (500 errors)

**Cause:** Supabase credentials are missing or incorrect

**Solution:** 
1. Double-check Supabase credentials in Vercel dashboard
2. Verify Supabase project is running
3. Check Supabase API is accessible from Vercel

### Issue: Logo not displaying

**Cause:** Logo file not in public folder

**Solution:** Ensure `/public/logo.png` exists and is valid

### Issue: Build failures

```bash
# Clear Vercel cache and redeploy
vercel --prod --force
```

## Database Seeding

Once deployed, seed the database with initial data:

```bash
# Connect to your Supabase database
# Import the schema from supabase-schema.sql
# Add initial projects, files, and other content
```

See `supabase-schema.sql` for the complete database schema.

## Custom Domain Setup

1. In Vercel Dashboard → Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_SITE_URL` environment variable

## SSL Certificate

Vercel automatically provides free SSL certificates. No additional setup needed.

## Performance Optimization

- Image optimization: Already configured with Next.js Image component
- Static generation: Dashboard components are client-side for real-time updates
- API routes: Optimized with Supabase queries

## Monitoring

Set up monitoring in Vercel:
1. Dashboard → Analytics
2. Enable Web Vitals
3. Monitor error rates and performance

## Rollback

To rollback to a previous deployment:
```bash
# List recent deployments
vercel list

# Rollback to specific deployment
vercel rollback <deployment-url>
```

## CI/CD Configuration

Vercel automatically deploys on:
- `git push` to main branch (production)
- Pull requests (preview deployments)

Configure in Vercel Dashboard → Project Settings → Git

## Support & Documentation

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
