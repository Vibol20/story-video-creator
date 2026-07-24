# AI Story Video Creator

A premium, dark-mode AI SaaS web app that turns any story into a narrated,
subtitled video — voices, AI scene images, music, sound effects, and export,
all in one editor. Built for Khmer + English creators.

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Framer Motion, Lucide Icons, Radix UI primitives, shadcn-style components
- No database — projects are saved to browser Local Storage with JSON
  export/import
- Ready to deploy on Vercel

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm run start
```

## Project structure
```
src/
  app/                 Routes (landing page + /dashboard/*)
  components/
    ui/                Reusable primitives (Button, Card, Slider, ...)
    landing/            Hero, Features, Testimonials, Pricing, FAQ, Footer
    dashboard/          Sidebar, Topbar, mobile nav
    features/           Story editor, voice panel, scene generator,
                         subtitles, music, sound effects, preview, export
  lib/                  utils, constants, localStorage layer, mock AI calls
  hooks/                useLocalStorage, useKeyboardShortcuts
  types/                Shared TypeScript types
```

## Wiring in real AI providers
Every AI call lives in `src/lib/mock-ai.ts` behind a small, typed function
per feature (rewrite, continue, summarize, grammar fix, translate,
text-to-speech, image generation, scene detection, thumbnails, titles,
hashtags, SEO description). Each function currently simulates a network
call and returns a plausible mock result — swap the body for a real
provider (OpenAI, ElevenLabs, Stable Diffusion / your image API, etc.) and
every screen that calls it keeps working unchanged.

## Keyboard shortcuts
| Shortcut | Action |
| --- | --- |
| Ctrl/Cmd + Enter | Generate scenes |
| Ctrl/Cmd + S | Save project |
| Ctrl/Cmd + D | Duplicate |
| Ctrl/Cmd + Z / Shift+Z | Undo / redo (hook wired, ready for you to connect to app state) |
