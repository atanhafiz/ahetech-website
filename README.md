# AHE Technology Website v2

A premium corporate website for AHE Technology Sdn Bhd, specialized in Engineering & Utility Mapping Services.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
# Create .env.local (or .env) with:
NEXT_PUBLIC_SITE_URL=https://www.ahetech.example
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

The build will automatically generate `sitemap.xml` and `robots.txt` via `next-sitemap` postbuild script.

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.jsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── projects/          # Projects page
│   ├── contact/           # Contact page
│   ├── layout.js          # Root layout (SEO, metadata, structured data)
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.jsx         # Navigation with animations
│   ├── Footer.jsx
│   ├── Hero.jsx           # Hero banner with animations
│   ├── ServiceCard.jsx
│   ├── ProjectCard.jsx
│   ├── ContactForm.jsx
│   └── Reveal.jsx         # Framer Motion reveal component
├── public/                # Static assets
│   ├── favicon.ico        # 🔧 Add your favicon
│   ├── og.jpg             # 🔧 Add 1200x630 Open Graph image
│   ├── apple-touch-icon.png # 🔧 Add 180x180 Apple icon
│   └── site.webmanifest   # PWA manifest
├── next-sitemap.config.js # Sitemap configuration
└── netlify.toml           # Netlify deployment config
```

## ✨ Features (v2 Upgrade)

- ✅ **SEO Optimized**: Complete metadata, OpenGraph, Twitter cards, canonical URLs
- ✅ **Sitemap & Robots**: Auto-generated via `next-sitemap`
- ✅ **Structured Data**: JSON-LD for Organization and WebSite
- ✅ **Animations**: Framer Motion for smooth, tasteful animations
- ✅ **Accessibility**: ARIA labels, semantic HTML, proper alt texts
- ✅ **Performance**: Lazy loading, optimized images, efficient caching
- ✅ **Real Content**: Bilingual (English/Malay) AHE Technology content
- ✅ **Security Headers**: Configured in Netlify config

## 🎨 Customization

### Environment Variables

Create `.env.local` (for local) or set in Netlify environment variables:

```env
NEXT_PUBLIC_SITE_URL=https://www.ahetech.example
```

### Google Site Verification

In `app/layout.js`, find the meta tag and replace `__GSC_TOKEN_TO_PASTE__` with your Google Search Console verification token:

```jsx
<meta name="google-site-verification" content="YOUR_TOKEN_HERE" />
```

### Replace Company Information

Search for comments marked with `🔧` and update:
- Company name: "AHE Technology Sdn Bhd"
- Contact information in `components/Footer.jsx` and `app/contact/page.jsx`
- Phone: Replace `+60 __-_______`
- Email: Replace `hello@ahetech.example`
- Address: Replace `__ (City, State)`

### Add Required Images

1. **favicon.ico** → `/public/favicon.ico`
2. **og.jpg** (1200x630) → `/public/og.jpg`
3. **apple-touch-icon.png** (180x180) → `/public/apple-touch-icon.png`

See `/public/img/README.md` for details.

### Replace Content Images

Update Unsplash placeholder URLs in:
- Components (ServiceCard, ProjectCard, Hero)
- Page files (home, about, services, projects)

Replace with your own images hosted in `/public/img/` or external URLs.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **Font**: Inter (via Next.js Google Fonts, preloaded)
- **Animations**: Framer Motion
- **SEO**: next-sitemap
- **Deployment**: Netlify-ready

## 📦 Dependencies

### Production
- `next`: 14.2.5
- `react`: ^18.3.1
- `react-dom`: ^18.3.1
- `framer-motion`: ^11.0.8
- `next-sitemap`: ^4.2.3

### Development
- `tailwindcss`: ^3.4.4
- `autoprefixer`: ^10.4.19
- `postcss`: ^8.4.39

## 🚢 Deploy to Netlify

1. Push your code to GitHub/GitLab
2. Connect repository to Netlify
3. Set environment variable: `NEXT_PUBLIC_SITE_URL` = your production URL
4. Build command: `npm run build` (automatic via `netlify.toml`)
5. Deploy!

The `netlify.toml` file includes:
- Next.js plugin configuration
- Cache headers for static assets
- Security headers (X-Frame-Options, etc.)

## 📝 Post-Build

After `npm run build`, the following are automatically generated:
- `/public/sitemap.xml`
- `/public/sitemap-*.xml` (if multiple sitemaps)
- `/public/robots.txt`

## 🎯 SEO Checklist

- [x] Metadata (title, description) on all pages
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Canonical URLs
- [x] Sitemap.xml
- [x] Robots.txt
- [x] Structured Data (JSON-LD)
- [x] Google Site Verification meta tag (🔧 add token)
- [x] Favicon and app icons
- [x] Alt text on all images
- [x] Semantic HTML

## 📝 License

© 2025 AHE Technology Sdn Bhd. All Rights Reserved.

---

Built with ❤️ by AHE Technology