# 301 Redirect Setup Instructions for wsnh.co.za

## What We've Set Up

We've configured 301 permanent redirects for your old website URLs to ensure Google properly indexes your new site structure.

### Key Redirects Configured:

1. **Old Service Pages:**
   - `/offering` → `/services`
   - `/offerings` → `/services`
   - `/products` → `/services`
   - `/product` → `/services`

2. **Old Contact Pages:**
   - `/contact-us` → `/contact`
   - `/contactus` → `/contact`

3. **Old About Pages:**
   - `/about-us` → `/about`
   - `/aboutus` → `/about`

4. **Old Quote Pages:**
   - `/get-quote` → `/quote`
   - `/request-quote` → `/quote`

5. **Old Homepage Variations:**
   - `/home` → `/`
   - `/index.html` → `/`
   - `/index.php` → `/`

6. **WWW Redirect:**
   - `www.wsnh.co.za/*` → `wsnh.co.za/*`

## Files Created:

### 1. `vercel.json`
This file contains Vercel-specific redirect configuration.

### 2. `next.config.mjs`
This file contains Next.js redirect configuration (recommended approach).

## Deployment Instructions:

### Step 1: Deploy to Vercel
1. Commit these changes to your repository
2. Push to your main branch
3. Vercel will automatically deploy the changes

### Step 2: Verify Redirects
After deployment, test the redirects:

\`\`\`bash
# Test from command line
curl -I https://wsnh.co.za/offering
# Should return: HTTP/1.1 301 Moved Permanently
# Location: https://wsnh.co.za/services

curl -I https://wsnh.co.za/contact-us
# Should return: HTTP/1.1 301 Moved Permanently
# Location: https://wsnh.co.za/contact
\`\`\`

Or test in browser:
- https://wsnh.co.za/offering (should redirect to /services)
- https://wsnh.co.za/contact-us (should redirect to /contact)
- https://wsnh.co.za/home (should redirect to homepage)

### Step 3: Submit to Google Search Console

1. **Log into Google Search Console**
   - Go to: https://search.google.com/search-console

2. **Request URL Removal (Optional but Recommended)**
   - Go to "Removals" in the left sidebar
   - Click "New Request"
   - Add old URLs like `/offering` and `/contact-us`
   - Google will re-crawl and see the 301 redirects

3. **Submit Updated Sitemap**
   - Go to "Sitemaps" in the left sidebar
   - Submit: `https://wsnh.co.za/sitemap.xml`
   - This helps Google discover your current URL structure

4. **Request Re-indexing**
   - Go to "URL Inspection"
   - Enter your new URLs (e.g., `https://wsnh.co.za/services`)
   - Click "Request Indexing"

### Step 4: Monitor in Google Search Console

After 1-2 weeks, check:
- **Coverage Report:** Old URLs should show as "Redirect"
- **Performance Report:** New URLs should start appearing
- **Index Status:** Old URLs removed, new URLs indexed

## Expected Timeline:

- **Immediate:** Redirects active after deployment
- **1-3 days:** Google starts detecting redirects
- **1-2 weeks:** Google updates search results
- **2-4 weeks:** Old URLs fully replaced in search results

## How to Add More Redirects:

If you find more old URLs that need redirecting, add them to `next.config.mjs`:

\`\`\`javascript
{
  source: '/old-page',
  destination: '/new-page',
  permanent: true,
}
\`\`\`

## Troubleshooting:

### If redirects aren't working:
1. Check Vercel deployment logs
2. Clear your browser cache (Ctrl+Shift+Delete)
3. Test in incognito/private mode
4. Check the deployment is live on Vercel dashboard

### If Google isn't updating:
1. Be patient - it can take 2-4 weeks
2. Use "Request Indexing" in Google Search Console
3. Check for crawl errors in Search Console
4. Ensure your sitemap is submitted

## Security Headers:

We've also added security headers in `vercel.json`:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: origin-when-cross-origin

These improve your site's security score.

## Need More Help?

If you need to add more redirects or have questions:
1. Check Google Search Console for old URLs still being crawled
2. Add them to the `next.config.mjs` file
3. Redeploy to Vercel

---

**Note:** Keep monitoring Google Search Console for the next few weeks to ensure all old URLs are properly redirected and the new structure is indexed.
