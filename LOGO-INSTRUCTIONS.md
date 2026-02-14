# Adding Your Logo to JLM Premier Website

Since you mentioned having a logo screenshot, here's how to add it to your website.

## Step 1: Prepare Your Logo File

### Recommended Formats
- **PNG** (with transparent background) - Best for most cases
- **SVG** - Best for perfect scaling at any size
- **WebP** - Modern format, smaller file size

### Recommended Sizes
- **Width**: 180-250 pixels for desktop navigation
- **Height**: 40-60 pixels for desktop navigation
- **Mobile**: Will automatically scale down

### File Naming
Save your logo as: `logo.png` or `logo.svg`

## Step 2: Add Logo to Project

### Create Assets Folder
```bash
mkdir -p src/app/assets
```

### Copy Your Logo
Place your logo file in: `/src/app/assets/logo.png`

## Step 3: Update Navigation Component

Open `/src/app/components/Navigation.tsx` and make these changes:

### At the top of the file, add the import:
```typescript
import logo from "../assets/logo.png";
```

### Replace the logo section (around line 27-33) with:
```typescript
{/* Logo */}
<Link to="/" className="flex items-center space-x-3">
  <img 
    src={logo} 
    alt="JLM Premier Closing Services" 
    className="h-10 md:h-12"
  />
</Link>
```

### If you want to keep the text alongside the logo:
```typescript
{/* Logo */}
<Link to="/" className="flex items-center space-x-3">
  <img 
    src={logo} 
    alt="JLM Premier" 
    className="h-10 md:h-12"
  />
  <div className="hidden sm:flex flex-col">
    <span className="text-xl font-semibold text-blue-900">JLM Premier</span>
    <span className="text-xs text-gray-600">Closing Coordination & Property Reports</span>
  </div>
</Link>
```

## Step 4: Update Footer (Optional)

Open `/src/app/components/Footer.tsx` and add logo to footer:

```typescript
import logo from "../assets/logo.png";

// In the footer, replace line 15-19 with:
<div className="md:col-span-2">
  <img 
    src={logo} 
    alt="JLM Premier" 
    className="h-12 mb-4"
  />
  <p className="text-sm mb-4">
    National Closing Coordination & Property Reports
  </p>
  <p className="text-sm text-gray-400">
    JLM Premier Closing Services is an independent vendor providing coordination and property reporting services nationwide.
  </p>
</div>
```

## Step 5: Add Favicon

A favicon is the small icon that appears in the browser tab.

### Create Favicon
1. Use your logo to create a 32x32px or 64x64px square version
2. Save as `favicon.ico` or `favicon.png`

### Add to Project
1. Place in `/public/favicon.ico` (create `/public` folder if needed)
2. Or use an online tool to generate from your logo:
   - https://favicon.io
   - https://realfavicongenerator.net

### Reference in HTML
The build process should automatically pick up `/public/favicon.ico`

## Alternative: Using SVG Logo

If your logo is SVG format:

```typescript
// Import
import { ReactComponent as Logo } from "../assets/logo.svg";

// Use
<Logo className="h-10 md:h-12 text-blue-900" />
```

## Color Considerations

### Match Logo to Site Colors
Current site uses:
- **Primary Blue**: `#1e3a8a` (blue-900)
- **White**: `#ffffff`
- **Gray**: Various shades

### If Logo Has Different Colors
You can update the site theme to match your logo:

In Tailwind, you can customize colors. For example, if your logo uses a different blue:
```typescript
// Create a custom color class
className="text-[#YOUR_LOGO_COLOR]"
```

## Testing Your Logo

After adding the logo:

1. **Run development server:**
   ```bash
   npm run dev
   ```

2. **Check these locations:**
   - [ ] Desktop navigation (top left)
   - [ ] Mobile navigation (top left)
   - [ ] Footer (if added)
   - [ ] Logo is clear and readable
   - [ ] Logo works on white and dark backgrounds

3. **Test responsiveness:**
   - [ ] Resize browser window
   - [ ] Check on mobile device
   - [ ] Ensure logo doesn't overflow or get cut off

## Logo Specifications Reference

### Current Text Logo
The site currently uses text-based branding:
- **Font**: Default system font (Tailwind)
- **Primary Text**: "JLM Premier"
- **Size**: text-2xl (24px)
- **Color**: blue-900 (#1e3a8a)
- **Tagline**: "National Closing Coordination & Property Reports"

### Recommended Logo Specs to Match
- **Height**: 40-48px for navigation
- **Format**: PNG with transparency or SVG
- **Color**: Include blue-900 (#1e3a8a) or request color scheme update
- **Style**: Professional, clean, modern

## If You Need Help with Logo Design

If you need to create or modify a logo:

### Online Tools (Free)
- **Canva**: https://canva.com
- **Figma**: https://figma.com
- **Photopea**: https://photopea.com (like Photoshop)

### Professional Options
- **Fiverr**: Hire a designer ($5-50)
- **99designs**: Logo design contests
- **Upwork**: Professional designers

### From Existing Image
If you have a screenshot or photo:
1. Use **remove.bg** to remove background
2. Crop to logo only
3. Resize to recommended dimensions
4. Save as PNG

## Quick Start If You Have Logo Right Now

If you can provide the logo file, I can show you exactly where to place it. For now:

1. Save logo as: `/src/app/assets/logo.png`
2. Follow Step 3 above to update Navigation.tsx
3. Rebuild: `npm run build`
4. Test: `npm run dev`

---

**Note**: The site is fully functional without a custom logo. The text-based logo looks professional and clean. Add your custom logo whenever you're ready!
