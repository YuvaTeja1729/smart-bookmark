# Environment Variables Setup

## Quick Fix for "Missing Supabase URL and Key" Error

This error occurs because the Supabase environment variables are not configured. Follow these steps:

### Step 1: Get Your Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project (or create a new one)
3. Go to **Settings** → **API**
4. Copy these two values:
   - **Project URL** → This is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 2: Update .env.local File

1. Open the `.env.local` file in the root of the project
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important:** 
- Do NOT include quotes around the values
- Make sure there are no spaces before or after the `=` sign
- The URL should start with `https://`

### Step 3: Restart Your Dev Server

After updating `.env.local`:

1. Stop your dev server (Ctrl+C)
2. Start it again: `npm run dev`
3. The error should be resolved!

### Example .env.local File

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Still Having Issues?

1. **Check file location**: Make sure `.env.local` is in the `smart-bookmarks` folder (same level as `package.json`)
2. **Check variable names**: They must be exactly:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. **Restart dev server**: Environment variables are only loaded when the server starts
4. **Check for typos**: Make sure there are no extra spaces or characters

### For Vercel Deployment

When deploying to Vercel, add these same environment variables in:
1. Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add both variables for all environments (Production, Preview, Development)
