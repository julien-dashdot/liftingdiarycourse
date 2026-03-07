# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Turbopack) at http://localhost:3000
npm run build    # Production build
npm run start    # Run production build
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 16 app using the App Router, TypeScript, and Tailwind CSS v4.

- `app/layout.tsx` — Root layout with Geist font variables and global metadata
- `app/page.tsx` — Home page (currently the default Next.js starter)
- `app/globals.css` — Global styles (Tailwind base)

Routing follows Next.js App Router conventions: folders under `app/` map to routes, with `page.tsx` as the route component and `layout.tsx` for shared layouts.
