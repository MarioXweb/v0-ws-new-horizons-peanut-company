# Fix Redirect Loop Error (ERR_TOO_MANY_REDIRECTS)

## What Happened?

The contact page had a redirect loop where `/contact` was redirecting to `/contact` infinitely.

## What We Fixed:

### 1. **Removed Self-Redirect in vercel.json**
**BEFORE (WRONG):**
\`\`\`json
{
  "source": "/contact",
  "destination": "/contact",  // ❌ This causes a loop!
  "permanent": false
}
\`\`\`

**AFTER (FIXED):**
\`\`\`json
// ✅ Removed the self-redirect completely
// /contact now loads the actual page
\`\`\`

### 2. **Kept Only Valid Redirects**
We kept redirects for OLD URLs:
- `/contact-us` → `/contact` ✅ (Different URL, not a loop)
- `/contactus` → `/contact` ✅ (Different URL, not a loop)

But removed:
- `/contact` → `/contact` ❌ (Same URL, causes loop)

## How to Clear the Error:

### Step 1: Deploy the Fixed Code
\`\`\`bash
git add .
git commit -m "Fix contact page redirect loop"
git push origin main
\`\`\`

### Step 2: Clear Your Browser Cache & Cookies

#### Chrome/Edge:
1. Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
2. Select "Cookies and other site data"
3. Select "Cached images and files"
4. Click "Clear data"

OR use Incognito/Private mode:
- `Ctrl + Shift + N` (Chrome)
- `Ctrl + Shift + P` (Edge)

#### Firefox:
1. Press `Ctrl + Shift + Delete`
2. Select "Cookies" and "Cache"
3. Click "Clear Now"

#### Safari:
1. Go to Safari → Preferences → Privacy
2. Click "Manage Website Data"
3. Search for "wsnh.co.za"
4. Click "Remove"

### Step 3: Clear Vercel Cache
1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → General
4. Scroll down to "Clear Build Cache"
5. Click "Clear Cache"
6. Redeploy the project

### Step 4: Test the Fix

After deploying and clearing cache, test:
\`\`\`bash
# Test from command line
curl -I https://wsnh.co.za/contact

# Should return:
# HTTP/2 200 OK
# (NOT 301 or 302 or 308)
\`\`\`

Or visit in browser:
- https://wsnh.co.za/contact (should load the page, not redirect)
- https://wsnh.co.za/contact-us (should redirect to /contact)

## Still Seeing the Error?

### Option 1: Hard Refresh
- Chrome/Firefox/Edge: `Ctrl + Shift + R` or `Ctrl + F5`
- Mac: `Cmd + Shift + R`

### Option 2: Try Different Browser
Test in a browser you haven't used for the site yet.

### Option 3: Check DNS Propagation
Sometimes DNS changes take time. Check at: https://dnschecker.org

### Option 4: Wait for Vercel Cache to Clear
Vercel's edge cache can take up to 60 seconds to clear globally.

## Current Valid Redirects:

### ✅ These redirects work correctly:
- `/offering` → `/services`
- `/contact-us` → `/contact` (old URL to new URL)
- `/about-us` → `/about`
- `/get-quote` → `/quote`
- `/products` → `/services`

### ❌ This redirect was removed (was causing the loop):
- `/contact` → `/contact` (REMOVED)

## How to Test After Fix:

1. **Clear browser data** (crucial!)
2. **Deploy the fixed code**
3. **Wait 1-2 minutes** for Vercel to deploy
4. **Test in incognito mode** first
5. **Visit** https://wsnh.co.za/contact

Expected result: Page loads normally, no redirect error.

## Prevention:

Never create redirects where source and destination are the same:
\`\`\`json
// ❌ NEVER DO THIS:
{
  "source": "/page",
  "destination": "/page"  // This creates a loop!
}
\`\`\`

Only redirect different URLs:
\`\`\`json
// ✅ THIS IS OK:
{
  "source": "/old-page",
  "destination": "/new-page"  // Different URLs
}
\`\`\`

## Quick Fix Command:

If you want to test without clearing cache, use curl:
\`\`\`bash
# This bypasses browser cache
curl -L https://wsnh.co.za/contact

# Should show HTML content, not redirect errors
\`\`\`
