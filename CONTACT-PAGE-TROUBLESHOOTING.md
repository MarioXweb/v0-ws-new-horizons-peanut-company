# Contact Page Troubleshooting Guide

## Current Setup

Your contact page is located at: `app/contact/page.tsx`

This follows the Next.js App Router structure and should be accessible at: `https://wsnh.co.za/contact`

## If the page is not loading:

### 1. Check Build Logs
After deploying to Vercel, check the build logs:
- Go to your Vercel dashboard
- Click on your project
- Click on the latest deployment
- Check the "Build Logs" tab
- Look for any errors related to `/contact`

### 2. Verify File Structure
Ensure your file structure looks like this:
\`\`\`
app/
├── contact/
│   └── page.tsx
├── layout.tsx
├── page.tsx
└── globals.css
\`\`\`

### 3. Check for TypeScript Errors
The contact page uses TypeScript. Make sure there are no type errors:
\`\`\`bash
npm run build
\`\`\`

### 4. Test Locally First
Before deploying, test locally:
\`\`\`bash
npm run dev
\`\`\`
Then visit: `http://localhost:3000/contact`

### 5. Clear Vercel Cache
Sometimes Vercel caches old builds:
- Go to Vercel dashboard
- Settings → General
- Scroll to "Clear Cache"
- Redeploy

### 6. Check next.config.mjs
Make sure the config doesn't exclude the contact page:
\`\`\`javascript
// Should NOT have:
// pageExtensions: ['js', 'jsx', 'ts', 'tsx'] // excluding contact
\`\`\`

## Common Errors & Fixes

### Error: "Page not found"
**Fix:** Ensure `app/contact/page.tsx` exists and is named exactly `page.tsx` (not `contact.tsx`)

### Error: "Hydration failed"
**Fix:** This is usually caused by server/client mismatch. The new code includes proper `"use client"` directive.

### Error: "Module not found"
**Fix:** Check all imports in `page.tsx`:
- `@/components/ui/button`
- `@/components/ui/input`
- `@/components/ui/textarea`
- `framer-motion`
- `next/image`

### Error: "Cannot read properties of undefined"
**Fix:** The new code includes proper null checks and error handling.

## Formspree Setup

The contact form uses Formspree (https://formspree.io/f/xvgblwrv)

If forms aren't working:
1. Check Formspree dashboard for submissions
2. Verify the endpoint URL is correct
3. Check browser console for CORS errors

## Testing Checklist

After deployment, test these:

- [ ] Page loads at `https://wsnh.co.za/contact`
- [ ] All contact information displays correctly
- [ ] WhatsApp button opens WhatsApp
- [ ] Email buttons open email client
- [ ] Address button opens Google Maps
- [ ] Contact form submits successfully
- [ ] Form validation works (required fields)
- [ ] Success message appears after submission
- [ ] Error message appears if submission fails
- [ ] Google Maps embed loads
- [ ] Page is mobile responsive

## Alternative: Create Simple Static Contact Page

If the current setup doesn't work, here's a minimal version:

\`\`\`tsx
export default function ContactPage() {
  return (
    <main className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#AD0C12]">Contact Us</h1>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Address</h3>
            <p>10 Nicholls Street, Chamdor, Krugersdorp</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <a href="tel:0106016084" className="text-[#AD0C12]">010 601 6084</a>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Email</h3>
            <a href="mailto:sales@wsnh.co.za" className="text-[#AD0C12]">sales@wsnh.co.za</a>
          </div>
        </div>
      </div>
    </main>
  )
}
\`\`\`

## Need More Help?

If the page still doesn't work after trying these steps:
1. Share the exact error message from Vercel build logs
2. Share the URL that's not working
3. Share any browser console errors (F12 → Console tab)
