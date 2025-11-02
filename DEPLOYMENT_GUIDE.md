# 🚀 AHE Technology Website v2 - Netlify Deployment Guide

## 📋 Pre-Deployment Checklist

### ✅ Configuration Files Verified

- [x] `netlify.toml` - Configured with build command and Next.js plugin
- [x] `next-sitemap.config.js` - Sitemap generation configured
- [x] `next.config.js` - Image optimization and experimental.appDir enabled
- [x] `package.json` - Postbuild script for sitemap generation

## 🎯 Step-by-Step Deployment Instructions

### Step 1: Connect GitHub Repository to Netlify

1. Log in to [Netlify Dashboard](https://app.netlify.com/)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify to access your GitHub account
5. Select repository: **`atanhafiz/ahetech-website`**
6. Click **"Deploy site"**

### Step 2: Configure Build Settings

Netlify should auto-detect Next.js, but verify these settings:

**Build settings:**
- **Build command:** `npm run build`
- **Publish directory:** `.next` (auto-set by Next.js plugin)
- **Node version:** `18.x` (set in `netlify.toml`)

**Note:** The `netlify.toml` file already configures these, so they should be auto-detected.

### Step 3: Set Environment Variables

1. Go to **Site settings** → **Environment variables**
2. Click **"Add variable"**
3. Add:
   - **Key:** `NEXT_PUBLIC_SITE_URL`
   - **Value:** `https://ahetech.netlify.app`
4. Click **"Save"**

### Step 4: Configure Site Name

1. Go to **Site settings** → **General** → **Site details**
2. Click **"Change site name"**
3. Set to: **`ahetech`**
4. Your site will be available at: `https://ahetech.netlify.app`

### Step 5: Enable Automatic Deploys

1. Go to **Deploys** tab
2. Under **"Deploy settings"** → **"Continuous Deployment"**
3. Ensure **"Automatic deploys"** is enabled
4. Verify branch: **`main`** (or your default branch)

### Step 6: Trigger First Deployment

1. Click **"Trigger deploy"** → **"Deploy site"**
2. Monitor build logs in the **Deploys** tab
3. Wait for build to complete (usually 2-5 minutes)

## ✅ Post-Deployment Verification

After deployment completes, run the verification script:

```bash
# Run the verification script
node scripts/verify-deployment.js
```

Or manually check each item below.

### 1. Site Availability

- ✅ Visit: https://ahetech.netlify.app
- ✅ Confirm homepage loads without errors
- ✅ Check all navigation links work

### 2. Build Output Verification

In Netlify build logs, verify you see:
```
info  - Generating static pages (0/5)
info  - Finalizing page optimization
info  - Generating sitemap...
```

**Expected build output:**
- No critical errors
- Sitemap generation completes
- Build succeeds

### 3. Sitemap Verification

- ✅ Visit: https://ahetech.netlify.app/sitemap.xml
- ✅ Verify all pages listed:
  - `/`
  - `/about`
  - `/services`
  - `/projects`
  - `/contact`

### 4. Robots.txt Verification

- ✅ Visit: https://ahetech.netlify.app/robots.txt
- ✅ Should contain:
```
User-agent: *
Allow: /
Sitemap: https://ahetech.netlify.app/sitemap.xml
```

### 5. SEO & OG Metadata Verification

Check HTML source (View Page Source or curl):

```bash
curl -L -s https://ahetech.netlify.app | grep -E "og:|twitter:"
```

**Expected meta tags:**
- `<meta property="og:title" ...>`
- `<meta property="og:description" ...>`
- `<meta property="og:image" ...>`
- `<meta name="twitter:card" ...>`

**Test social preview:**
- Visit: https://www.opengraph.xyz/
- Enter: `https://ahetech.netlify.app`
- Verify preview displays correctly

### 6. Structured Data Verification

Check for JSON-LD schema:
- ✅ View page source
- ✅ Search for `application/ld+json`
- ✅ Verify Organization schema present

### 7. Performance Check

1. Open Chrome DevTools (F12)
2. Go to **Lighthouse** tab
3. Run audit for:
   - Desktop
   - Mobile
4. Verify scores:
   - **Performance:** ≥ 90
   - **Accessibility:** ≥ 90
   - **SEO:** ≥ 90
   - **Best Practices:** ≥ 90

## 🔧 Optional Enhancements

### Custom Domain Setup

1. Go to **Domain settings** → **Add custom domain**
2. Enter: `www.ahetech.com.my`
3. Follow DNS configuration instructions
4. Netlify will auto-provision SSL certificate

### Google Search Console

1. Visit [Google Search Console](https://search.google.com/search-console)
2. Add property: `https://ahetech.netlify.app`
3. Verify ownership (HTML tag method - token in `app/layout.js`)
4. Submit sitemap: `https://ahetech.netlify.app/sitemap.xml`

### Continuous Deployment

- Automatic deploys are enabled by default
- Each push to `main` branch triggers new deployment
- Review deploy logs for any issues

## 🐛 Troubleshooting

### Build Fails

**Error: Missing environment variable**
- Solution: Add `NEXT_PUBLIC_SITE_URL` in Netlify dashboard

**Error: Sitemap generation fails**
- Solution: Verify `next-sitemap.config.js` exists
- Check `package.json` has `postbuild` script

**Error: Image optimization issues**
- Solution: Verify `next.config.js` remotePatterns configured

### Sitemap Not Found

1. Check build logs for sitemap generation
2. Verify `postbuild` script runs: `"postbuild": "next-sitemap"`
3. Check `.next` directory contains sitemap files

### OG Image Not Showing

1. Verify `public/og.jpg` exists (or `og.svg` as fallback)
2. Check Open Graph URL in `app/layout.js`
3. Test with: https://www.opengraph.xyz/

## 📊 Deployment Summary Template

After successful deployment, you should see:

```
✅ Netlify deployment successful
🌍 Live URL: https://ahetech.netlify.app
📄 Sitemap: https://ahetech.netlify.app/sitemap.xml
🤖 Robots.txt: https://ahetech.netlify.app/robots.txt
🧭 OG metadata: Valid
🎯 SEO status: PASS
📈 Performance: ≥90 (verify with Lighthouse)
```

## 🎉 Success Criteria

- [ ] Site accessible at https://ahetech.netlify.app
- [ ] All pages load without errors
- [ ] Sitemap.xml accessible and contains all routes
- [ ] Robots.txt properly configured
- [ ] OG metadata present in HTML
- [ ] Structured data (JSON-LD) present
- [ ] Lighthouse scores ≥90 for SEO
- [ ] Build completes without critical errors

## 📝 Notes

- First deployment may take 3-5 minutes
- Subsequent deployments (on push) are faster (~2-3 minutes)
- Netlify auto-manages SSL certificates
- Preview deployments are created for pull requests
- Build logs available in Netlify dashboard under "Deploys" tab
