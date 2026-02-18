# Smart Bookmarks App

A simple bookmark manager built with Next.js, Supabase, and Tailwind CSS. Features Google OAuth authentication and real-time bookmark synchronization across multiple tabs.

## Features

- 🔐 Google OAuth authentication (no email/password)
- 📑 Add bookmarks with URL and title
- 🔒 Private bookmarks (users can only see their own)
- ⚡ Real-time updates (changes sync across tabs instantly)
- 🗑️ Delete bookmarks
- 🚀 Deployed on Vercel

## Tech Stack

- **Next.js 16** (App Router)
- **Supabase** (Auth, Database, Realtime)
- **Tailwind CSS** (Styling)

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [Supabase](https://supabase.com) and create a new project
2. Wait for the project to finish provisioning

### 2. Set Up Google OAuth

1. In your Supabase project, go to **Authentication** > **Providers**
2. Enable **Google** provider
3. Add your Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials (Web application)
   - Add authorized redirect URIs:
     - `https://<your-project-ref>.supabase.co/auth/v1/callback`
     - `http://localhost:3000/auth/callback` (for local development)
   - Copy the Client ID and Client Secret to Supabase

### 3. Set Up the Database

1. In Supabase, go to **SQL Editor**
2. Run the migration file: `supabase/migrations/001_create_bookmarks_table.sql`
   - This creates the `bookmarks` table with Row Level Security policies
   - Enables Realtime for the table

### 4. Enable Realtime

1. In Supabase, go to **Database** > **Replication**
2. Enable replication for the `bookmarks` table (or it should already be enabled from the migration)

### 5. Install Dependencies

```bash
npm install
```

### 6. Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`
2. Fill in your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL`: Found in Project Settings > API
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Found in Project Settings > API

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign in
2. Click **New Project**
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Update Google OAuth redirect URI in Google Cloud Console:
   - Add: `https://<your-vercel-domain>/auth/callback`
6. Click **Deploy**

### 3. Update Supabase Redirect URLs

After deployment, update your Supabase Auth settings:
1. Go to **Authentication** > **URL Configuration**
2. Add your Vercel URL to **Redirect URLs**:
   - `https://<your-vercel-domain>/auth/callback`

## Project Structure

```
smart-bookmarks/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   └── callback/     # OAuth callback handler
│   │   ├── bookmarks/        # Bookmarks page
│   │   ├── login/            # Login page
│   │   ├── layout.js         # Root layout
│   │   └── page.js           # Home page (redirects)
│   ├── middleware.js         # Auth middleware
│   └── utils/
│       └── supabase/
│           ├── client.js     # Browser Supabase client
│           └── server.js     # Server Supabase client
├── supabase/
│   └── migrations/
│       └── 001_create_bookmarks_table.sql
└── package.json
```

## How It Works

- **Authentication**: Uses Supabase Auth with Google OAuth provider
- **Database**: PostgreSQL with Row Level Security (RLS) ensuring users can only access their own bookmarks
- **Real-time**: Uses Supabase Realtime to listen for database changes and update the UI instantly
- **Middleware**: Refreshes user sessions on each request

## License

MIT
