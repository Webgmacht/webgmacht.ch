# 🔐 DEPLOYMENT SECURITY CHECKLIST

## ✅ COMPLETED SECURITY FIXES

### 1. Credentials Management
- [x] Replaced real production keys in `.env.example` with placeholders
- [x] Deleted `.env.local` with production credentials
- [x] Created `.env.local.example` as development template
- [x] .gitignore correctly configured to exclude `.env*` files

### 2. Content Security Policy
- [x] Removed `'unsafe-eval'` from CSP (no longer needed)
- [x] CSP still allows `'unsafe-inline'` for theme script (acceptable risk)
- [x] Added security headers: X-Frame-Options, X-Content-Type-Options, etc.

### 3. Rate Limiting
- [x] Implemented Vercel KV (Redis) support
- [x] Added graceful fallback to in-memory when Redis unavailable
- [x] Fixed IP detection to use last IP (original client) instead of first
- [x] Proper Retry-After headers for 429 responses

### 4. Dependencies
- [x] Installed `@upstash/ratelimit` and `@upstash/redis`
- [x] No security vulnerabilities in npm audit

---

## 📋 BEFORE DEPLOYMENT TO PRODUCTION

### Step 1: Rotate Supabase Keys (CRITICAL)
⚠️ **Old keys are exposed in git history**

1. Go to Supabase Dashboard > Project Settings > API
2. Click "Generate new key" under "Anon public key"
3. Copy the new key
4. Update Vercel environment variable `SUPABASE_PUBLISHABLE_KEY`

### Step 2: Clean Git History (Optional but Recommended)
```bash
# Install git-filter-repo if not installed
pip install git-filter-repo

# Remove .env.example from entire git history
git filter-repo --invert-paths --path .env.example

# Force push to repo (WARNING: Rewrites history)
git push origin --force-with-lease

# Team members need to re-clone
```

### Step 3: Set Up Vercel KV (Redis)
In Vercel Dashboard:
1. Go to Storage > Create Database > KV
2. Connect to your project
3. Environment variables auto-added:
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_BASE_URL` (optional)

### Step 4: Configure Vercel Environment Variables
In Vercel Dashboard > Project Settings > Environment Variables:

```
SUPABASE_URL = https://your-prod-project.supabase.co
SUPABASE_PUBLISHABLE_KEY = sb_public_... (new rotated key)
KV_REST_API_URL = (auto-set by Vercel KV)
KV_REST_API_TOKEN = (auto-set by Vercel KV)
```

### Step 5: Update Development Setup
For local development, create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SUPABASE_URL=https://your-DEV-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_public_... (from DEV project)
```

**Important**: Use a separate DEV Supabase project (create free tier at supabase.com)

### Step 6: Testing
```bash
# Local development test
npm run dev

# Test rate limiting with 10 rapid requests
for i in {1..10}; do 
  curl -X POST http://localhost:3000/api/kontakt \
    -H "Content-Type: application/json" \
    -d '{"name":"Test","email":"test@example.com","firma":"Test","paket":"starter","nachricht":"Test message"}'
  echo ""
done

# After 5th request, should get 429 (Too Many Requests)
```

### Step 7: Verify Build
```bash
npm run build
# Should complete without TypeScript errors
```

### Step 8: Deploy to Vercel
```bash
git push origin main
# Vercel automatically deploys and uses environment variables
```

### Step 9: Post-Deployment Verification
1. Check deployment logs in Vercel dashboard
2. Test contact form at https://webgmacht.ch/kontakt
3. Verify rate limiting works (429 after 5 rapid requests)
4. Check server logs for any Redis connection issues

---

## 🔍 SECURITY VERIFICATION CHECKLIST

Before considering deployment complete:

- [ ] Supabase keys rotated (old ones removed from production)
- [ ] Vercel KV configured and connected
- [ ] Vercel environment variables set for all sensitive data
- [ ] Contact form works (test with valid data)
- [ ] Rate limiting works (test with 10 rapid requests → 429 error)
- [ ] No "unsafe-eval" in browser console
- [ ] No TypeScript errors in build
- [ ] Logs checked for any Redis failures
- [ ] Email is received for valid contact form submission

---

## 🚨 WHAT NOT TO DO

❌ Never hardcode credentials in code
❌ Never commit `.env.local` or `.env.*.local` files
❌ Never use production credentials in development
❌ Never deploy with `NODE_ENV=development`
❌ Never use `unsafe-eval` or `unsafe-inline` in production CSP
❌ Never use in-memory rate limiting in multi-instance production
❌ Never share API keys via chat, email, or unencrypted channels

---

## 📚 RELATED DOCUMENTATION

- [SECURITY_FIXES.md](./SECURITY_FIXES.md) - Detailed security fixes
- [SECURITY_REVIEW.md](./SECURITY_REVIEW.md) - Full security audit report
- [.env.local.example](./.env.local.example) - Development environment template
- [.env.example](./.env.example) - Production environment template (no real keys)

---

## 🔗 EXTERNAL RESOURCES

- [Vercel KV Documentation](https://vercel.com/docs/storage/vercel-kv)
- [Upstash Rate Limiting](https://upstash.com/docs/redis/features/ratelimiting)
- [Content Security Policy Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Supabase Security Best Practices](https://supabase.com/docs/guides/self-hosting/security/overview)
- [Next.js Security Best Practices](https://nextjs.org/docs/security)

---

## 📞 SUPPORT

If you encounter issues:

1. Check Vercel deployment logs: Dashboard > Deployments > [latest]
2. Check server logs: Vercel > Project Settings > Function Logs
3. Test Redis connection: `npx upstash-redis-cli`
4. Verify environment variables are set in Vercel dashboard
5. Ensure git changes are committed and pushed

