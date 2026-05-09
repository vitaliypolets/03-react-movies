# 03-react-movies

Vite + React + TypeScript movie search app using TMDB API.

## Start

```bash
npm install
cp .env.example .env
npm run dev
```

Add your TMDB Bearer token to `.env`:

```env
VITE_TMDB_TOKEN=your_tmdb_bearer_token_here
```

## Build

```bash
npm run build
```

## Deploy to Vercel

Add `VITE_TMDB_TOKEN` in Vercel Project Settings → Environment Variables, then redeploy.
