# Quick Setup Guide

## Prerequisites

1. A Supabase account ([sign up here](https://supabase.com))
2. A Google Cloud account (for OAuth credentials)
3. A Vercel account ([sign up here](https://vercel.com))

## Step-by-Step Setup

### 1. Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Go to **Project Settings** > **API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Database Setup

1. In Supabase, go to **SQL Editor**
2. Copy and paste the contents of `supabase/migrations/001_create_bookmarks_table.sql`
3. Click **Run** to execute the migration
4. This creates the `bookmarks` table with proper security policies

### 3. Enable Realtime

1. Go to **Database** > **Replication** in Supabase
2. Find the `bookmarks` table and toggle it ON (or verify it's already enabled)

### 4. Google OAuth Setup

#### In Google Cloud Console:

1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Enable **Google+ API** (or **Google Identity Services API**)
4. Go to **Credentials** > **Create Credentials** > **OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Add **Authorized redirect URIs**:
   - `https://<your-project-ref>.supabase.co/auth/v1/callback`
   - `http://localhost:3000/auth/callback` (for local dev)
7. Copy **Client ID** and **Client Secret**

#### In Supabase:

1. Go to **Authentication** > **Providers**
2. Enable **Google**
3. Paste your **Client ID** and **Client Secret**
4. Save

### 5. Local Development

1. Copy `.env.local.example` to `.env.local`
2. Fill in your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

### 6. Deploy to Vercel

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. In Vercel:
   - Click **New Project**
   - Import your GitHub repo
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click **Deploy**

3. After deployment:
   - Copy your Vercel URL (e.g., `https://your-app.vercel.app`)
   - Add to Google OAuth redirect URIs: `https://your-app.vercel.app/auth/callback`
   - Add to Supabase **Authentication** > **URL Configuration** > **Redirect URLs**

## Testing Real-time Updates

1. Open your app in two browser tabs
2. Log in with Google in both tabs
3. Add a bookmark in one tab
4. It should appear instantly in the other tab without refresh!

## Troubleshooting

- **Build fails**: Make sure environment variables are set in Vercel
- **OAuth doesn't work**: Verify redirect URIs match exactly in Google Console and Supabase
- **Real-time not working**: Check that Realtime is enabled for `bookmarks` table in Supabase
- **Can't see bookmarks**: Verify RLS policies are applied (run the migration again)
