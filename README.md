# JLM Premier Closing Services - Business Website

A professional, RESPA-compliant business website for JLM Premier Closing Services, built with React, React Router, and Tailwind CSS.

## Features

### Multi-Page Structure
- **Home** - Hero section, service overview, trust indicators, and CTA
- **About** - Company overview, mission, competitive advantages, industry context
- **Services** - Detailed breakdown of all three service channels with tabbed navigation
- **Pricing** - Complete national pricing matrix with tier-based structure
- **Compliance** - RESPA compliance details, security measures, legal information
- **Contact** - Contact form, company information, FAQ section

### Service Channels
1. **Channel A: Property Reports** - For lenders, brokers, and attorneys
2. **Channel B: Transaction & Curative Coordination** - For lenders and brokers (most popular)
3. **Channel C: Closing Coordination Only** - For title companies

### Design Features
- Professional warm taupe and black color scheme matching the company logo
- Fully responsive design (mobile, tablet, desktop)
- Sticky navigation with mobile menu and integrated logo
- Consistent branding throughout
- Security and compliance-focused messaging
- Clean, trustworthy typography

### Technical Stack
- React 18.3.1
- React Router 7 (Data Mode)
- Tailwind CSS v4
- TypeScript
- Radix UI components
- Lucide React icons

## Getting Started

### Development
```bash
# Install dependencies (if needed)
npm install

# Start development server
npm run dev
```

### Building for Production
```bash
npm run build
```

The build output will be in the `dist` folder, which can be deployed to any static hosting service.

## Deployment Options

### Option 1: Squarespace or Wix
Since these platforms don't natively support React apps, you'll need to:
1. Build the project (`npm run build`)
2. Deploy the `dist` folder to a hosting service like:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront
3. Point your Squarespace/Wix domain to the hosted React app

### Option 2: Direct Hosting
Deploy directly to platforms that support React:
- **Netlify** - Drop the `dist` folder or connect GitHub
- **Vercel** - Automatic deployment from GitHub
- **Cloudflare Pages** - Fast global CDN
- **AWS Amplify** - Full AWS integration

### Option 3: Traditional Web Hosting
1. Build the project
2. Upload the contents of the `dist` folder to your web host via FTP
3. Configure your web server to serve `index.html` for all routes

## Integration Notes

### Email Integration
The contact form currently shows a browser alert. To connect to your email:
1. Set up a backend service (e.g., AWS Lambda, Netlify Functions)
2. Or use a form service like:
   - Formspree
   - Basin
   - Netlify Forms
   - SendGrid

### Google Workspace
Since you're using Google Workspace, you can:
- Use Gmail for the contact form emails
- Set up Google Forms as an alternative
- Use Google Apps Script for form processing

### Notion Integration
The site is designed to work alongside your Notion workspace. You can:
- Keep internal operations in Notion
- Use this site for public-facing information
- Link between systems as needed

### QuickBooks Integration
Financial data stays in QuickBooks. This site provides:
- Transparent pricing for clients
- Contact forms for new business
- Service descriptions to support sales

## Customization

### Logo
You mentioned having a logo. To add it:
1. Place your logo image in `/src/app/assets/` (create this folder)
2. Update `/src/app/components/Navigation.tsx` to import and use the logo
3. Update `/src/app/components/Footer.tsx` if needed

### Colors
The site uses warm taupe (#c2a693) and black (#1a1a1a) as brand colors matching the company logo:
- Primary: Black `#1a1a1a`
- Accent: Warm Taupe `#c2a693`
- Background: Off-white `#fdfcfb`
- Muted: Light taupe `#f5f1ed`
- Colors are defined in `/src/styles/theme.css`

### Content
All content is in the page files under `/src/app/pages/`:
- Update text, pricing, or service descriptions directly in these files
- The content matches your business plan and rate sheets

### State Tier Classifications
The full 50-state tier classification is mentioned but not fully listed. To add:
1. Edit `/src/app/pages/Pricing.tsx`
2. Add a collapsible section with all state classifications
3. Or create a downloadable PDF with the full matrix

## Security & Compliance

### RESPA Compliance
The site emphasizes your compliance-safe vendor model:
- Clear disclaimers about what services you DO and DON'T provide
- Vendor fee structure explanation
- Licensed partner requirements

### SSL/HTTPS
Make sure to deploy with SSL enabled (most modern hosts do this automatically):
- Netlify/Vercel provide automatic SSL
- Let's Encrypt for traditional hosting
- Required for secure form submissions

### Privacy Policy
You'll want to add:
- A formal privacy policy document
- Cookie consent if needed (depends on audience)
- GDPR compliance if serving EU clients

## File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── RootLayout.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Pricing.tsx
│   │   ├── Compliance.tsx
│   │   └── Contact.tsx
│   ├── routes.tsx        # Router configuration
│   └── App.tsx           # Main app component
└── styles/
    ├── index.css
    ├── tailwind.css
    └── theme.css
```

## Support

For questions about the website code or deployment, refer to:
- React Router documentation: https://reactrouter.com
- Tailwind CSS documentation: https://tailwindcss.com
- Netlify deployment: https://docs.netlify.com

## License

© 2026 JLM Premier Closing Services. All rights reserved.