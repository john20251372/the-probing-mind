# The Probing Mind — Blog

A quiet luxury blog about consciousness, quantum physics, and the nature of reality.

## Quick Start (5 minutes to deploy)

```bash
# 1. Clone or copy this folder
cd the-probing-mind

# 2. Install dependencies
npm install

# 3. Run locally
npm run dev
# Open http://localhost:3000

# 4. Deploy to Vercel
npx vercel
# Or connect GitHub repo to vercel.com for auto-deploy
```

## Before You Deploy

1. **Replace `YOUR_VIDEO_ID`** in two files:
   - `app/page.tsx` (home page)
   - `app/episodes/ep01/page.tsx` (episode page)
   - Find your YouTube video ID from the URL: youtube.com/watch?v=THIS_PART

2. **Replace `YOUR_CHANNEL`** in `app/layout.tsx` nav link

3. **Add a favicon**: Drop a favicon.ico in the `public/` folder

## Custom Domain (Optional)

1. Go to your Vercel dashboard then Project then Settings then Domains
2. Add your domain
3. Update DNS records as instructed by Vercel
4. SSL is automatic

## Project Structure

```
app/
  layout.tsx              Global nav + footer
  page.tsx                Home (hero + latest episode)
  globals.css             All styles (quiet luxury design system)
  about/page.tsx          About Me (elevated/mystic bio)
  episodes/ep01/page.tsx  Episode 01 with video + full script
```

## Adding New Episodes

1. Create app/episodes/ep02/page.tsx (copy ep01 as template)
2. Update the episode list on the home page (app/page.tsx)
3. Vercel auto-deploys on push

## Design System

- Display font: Cormorant Garamond (thin weight)
- Chinese font: LXGW WenKai (霞鹜文楷) — 楷体
- Body font (English): EB Garamond
- UI font: Manrope (light weight)
- Background: #0A0A0A (near-black)
- Text: #F5F0EB (warm cream)
- Accent: #C4A97D (muted gold)
