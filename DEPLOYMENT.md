# JLM Premier - Deployment Guide

## Quick Start Deployment

### Option 1: Netlify (Recommended - Easiest)

1. **Create a Netlify account** at https://netlify.com

2. **Deploy via drag & drop:**
   ```bash
   npm run build
   ```
   - Go to https://app.netlify.com/drop
   - Drag the `dist` folder onto the page
   - Your site is live!

3. **Connect your domain:**
   - In Netlify dashboard: Site settings → Domain management
   - Add your custom domain
   - Update DNS settings as instructed

4. **Enable HTTPS:**
   - Automatic with Netlify (free SSL certificate)

### Option 2: Vercel

1. **Create account** at https://vercel.com

2. **Deploy:**
   ```bash
   npm install -g vercel
   vercel
   ```
   - Follow the prompts
   - Your site is deployed!

3. **Custom domain:**
   - Vercel dashboard → Settings → Domains
   - Add your domain

### Option 3: Traditional Web Hosting (cPanel, GoDaddy, etc.)

1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Upload files:**
   - Connect via FTP/SFTP to your web host
   - Upload the entire contents of the `dist` folder to your `public_html` or `www` directory

3. **Configure server:**
   - Create a `.htaccess` file (for Apache) with:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```
   - This ensures React Router works correctly

### Option 4: AWS S3 + CloudFront

1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Create S3 bucket:**
   - Go to AWS S3 console
   - Create bucket with public access
   - Enable static website hosting

3. **Upload files:**
   - Upload contents of `dist` folder to S3
   - Set permissions to public read

4. **Create CloudFront distribution:**
   - Point to S3 bucket
   - Configure SSL certificate
   - Add custom domain

## Post-Deployment Checklist

### 1. Test All Pages
- [ ] Home page loads correctly
- [ ] All navigation links work
- [ ] About page displays properly
- [ ] Services page tabs function
- [ ] Pricing tables are readable
- [ ] Compliance page loads
- [ ] Contact form appears (even if not connected yet)
- [ ] 404 page shows for invalid URLs

### 2. Mobile Testing
- [ ] Test on iPhone/Android
- [ ] Mobile menu works
- [ ] All content is readable
- [ ] Forms are usable on mobile

### 3. SSL/Security
- [ ] HTTPS is enabled
- [ ] No mixed content warnings
- [ ] Security headers configured (if possible)

### 4. SEO Basics
- [ ] Update page titles (see SEO section below)
- [ ] Add meta descriptions
- [ ] Submit sitemap to Google Search Console
- [ ] Add Google Analytics (optional)

## Connecting the Contact Form

Your contact form currently shows a browser alert. To make it functional:

### Option 1: Formspree (Easiest)

1. Sign up at https://formspree.io
2. Create a form and get your endpoint
3. Update `/src/app/pages/Contact.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      alert('Thank you! We will contact you within 24 hours.');
      setFormData({ /* reset form */ });
    }
  } catch (error) {
    alert('Sorry, there was an error. Please email us directly.');
  }
};
```

### Option 2: Netlify Forms

If using Netlify, add to your form tag:
```html
<form onSubmit={handleSubmit} data-netlify="true" name="contact">
```

### Option 3: SendGrid + AWS Lambda

For full control, set up:
1. AWS Lambda function to send emails via SendGrid
2. API Gateway endpoint
3. Update form to POST to your API

### Option 4: Direct Email Link (Temporary)

Replace form submit with:
```typescript
window.location.href = `mailto:info@jlmpremier.com?subject=Contact from ${formData.name}&body=${formData.message}`;
```

## Adding Your Logo

1. **Prepare your logo:**
   - Save as PNG or SVG
   - Recommended size: 200-300px width
   - Transparent background preferred

2. **Add to project:**
   ```bash
   # Create assets folder
   mkdir -p src/app/assets
   
   # Copy logo file
   cp /path/to/your-logo.png src/app/assets/logo.png
   ```

3. **Update Navigation.tsx:**
   ```typescript
   import logo from '../assets/logo.png';
   
   // In the navigation component:
   <Link to="/" className="flex items-center space-x-2">
     <img src={logo} alt="JLM Premier" className="h-10" />
   </Link>
   ```

## SEO Optimization

### Add Page Titles and Meta Tags

Create `/src/app/components/SEO.tsx`:

```typescript
import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
}

export function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | JLM Premier Closing Services`;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
  }, [title, description]);

  return null;
}
```

Then add to each page:
```typescript
<SEO 
  title="Home" 
  description="National closing coordination and property reports for lenders, brokers, and title companies."
/>
```

## Google Workspace Integration

### Email Setup
1. Use your Google Workspace email: info@jlmpremier.com
2. Configure in your contact form service
3. Set up email forwarding rules in Gmail

### Google Analytics
1. Create GA4 property
2. Add tracking code to `/index.html`
3. Or use a React analytics library

## Monitoring & Maintenance

### Analytics to Track
- Page views
- Contact form submissions
- Most visited pages
- User flow through site

### Regular Updates
- Keep dependencies updated: `npm update`
- Review and update pricing as needed
- Update content based on business changes
- Monitor for broken links

## Troubleshooting

### Routes not working after deployment
- Add proper server configuration (see .htaccess above)
- Or use hash router (less ideal): change to `createHashRouter`

### Images not loading
- Check file paths are correct
- Ensure images are in `dist` folder after build
- Verify image URLs in browser console

### Form not submitting
- Check browser console for errors
- Verify form action URL
- Test with a simple alert first

## Security Best Practices

1. **Enable HTTPS** (critical!)
2. **Add security headers** via hosting provider
3. **Regular backups** of your site
4. **Keep dependencies updated**
5. **Monitor for vulnerabilities**: `npm audit`

## Support Resources

- **React Router**: https://reactrouter.com
- **Tailwind CSS**: https://tailwindcss.com
- **Netlify Docs**: https://docs.netlify.com
- **Web hosting support**: Contact your hosting provider

---

## Quick Reference: Common Commands

```bash
# Development
npm install          # Install dependencies
npm run dev         # Start dev server

# Production
npm run build       # Build for production
npm run preview     # Preview production build locally

# Maintenance
npm update          # Update dependencies
npm audit           # Check for vulnerabilities
npm audit fix       # Fix vulnerabilities
```

---

**Need help?** The website is fully functional and ready to deploy. Follow the steps above for your chosen hosting platform, and you'll be live within minutes!
