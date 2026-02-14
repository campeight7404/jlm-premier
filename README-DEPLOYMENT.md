# JLM Premier Closing Services - Deployment Guide

## Quick Deployment to Vercel

### Prerequisites
- GitHub account
- Vercel account
- Domain: jlmpremier.com

### Step 1: Push to GitHub
1. Ensure all files are committed to your GitHub repository
2. Files should be at the **root level** of the repository:
   - ✅ `package.json` (at root)
   - ✅ `index.html` (at root)
   - ✅ `src/` folder (at root)
   - ✅ `vite.config.ts` (at root)

### Step 2: Deploy to Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. **Framework Preset:** Vite (auto-detected)
4. **Root Directory:** `./` (leave default)
5. **Build Command:** `npm run build` (auto-detected)
6. **Output Directory:** `dist` (auto-detected)
7. Click **Deploy**

### Step 3: Configure Custom Domain
1. In Vercel Dashboard → Project Settings → Domains
2. Add domain: `jlmpremier.com`
3. Add domain: `www.jlmpremier.com`
4. Vercel will provide DNS records

### Step 4: Update DNS in Squarespace
1. Go to Squarespace DNS settings
2. Add the DNS records provided by Vercel:
   - **A Record:** @ → Vercel IP
   - **CNAME Record:** www → cname.vercel-dns.com

### Build Time
- Typical build: 2-3 minutes
- If build fails, check the build logs in Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Site Structure

- **Homepage:** Regional closing coordination & property reports
- **Services:** Three service channels (A, B, C)
- **Service Area:** 11 states (MN, IA, WI, MO, IL, IN, MI, OH, TN, KY, FL)
- **About:** Company information and compliance positioning
- **Contact:** Contact form and information
- **FAQ:** Frequently asked questions
- **Legal Pages:** Privacy Policy, Terms of Service

## Compliance Features

✅ RESPA compliance statements on every page
✅ Clear positioning as coordination services (not settlement/escrow)
✅ Licensed partner disclosures
✅ Vendor-based revenue model language
✅ Department of Insurance compliance language

## Support

For deployment issues: https://vercel.com/docs
For site edits: Edit files in `/src/app/pages/` directory
