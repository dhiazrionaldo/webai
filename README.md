# WebAI — Interactive AI Literacy Portal

An interactive 3D landing portal that helps a manufacturing company's staff learn about AI: latest AI news, workshop schedules with online registration, and video tutorials. The home screen is an animated factory scene (trucks, forklifts, workers, smoke, birds) where each info box opens a section.

**Live demo:** https://webai-opal.vercel.app

<!-- Add a screenshot or GIF here: ![WebAI home](docs/screenshot.png) -->

## Features

- **Animated 3D home scene** built with React Three Fiber, Drei and Spline, with separate mobile and desktop layouts
- **AI news** (`/berita`), **workshop schedule** (`/workshop`) and **video tutorials** (`/video`)
- **Workshop registration** (`/register/[id]`) saved to Supabase through a server route (`/api/register`)
- Responsive navigation with a dedicated mobile info-card view

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| 3D / motion | three.js, @react-three/fiber, @react-three/drei, Spline, Framer Motion |
| UI | Tailwind CSS 4, shadcn/ui, Lucide and Phosphor icons |
| Data | Supabase (Postgres) |
| Hosting | Vercel |

## Getting started

```bash
git clone https://github.com/dhiazrionaldo/webai.git
cd webai
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

### Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used by `/api/register` (never expose it to the client) |

## Project structure

```
app/
  page.tsx            # 3D landing scene
  berita/ workshop/ video/
  register/[id]/      # workshop registration form
  api/register/       # server route that writes to Supabase
components/           # scene objects (Forklifts, RoadTrucks, Clouds…) and navbars
data/siteData.ts      # menu and info-box content
```

## Author

Built by **Dhiaz Rionaldo**, [RTECH INDO](https://www.rtechindo.com).
