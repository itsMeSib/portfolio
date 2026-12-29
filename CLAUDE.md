# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands
- **Development**: `npm run dev` (runs the Next.js dev server with Turbopack/App Router)
- **Build**: `npm run build` (builds the application for production)
- **Start**: `npm run start` (runs the compiled production build)
- **Lint**: `npm run lint` (runs ESLint checks)

## High-Level Architecture
This is a modern, responsive mobile developer portfolio website built for **SIB**.

- **Framework**: Next.js (App Router, React 19)
- **Styling**: Tailwind CSS with standard modern dark slate/indigo theme palette
- **Icons**: `lucide-react`
- **Animations**: `framer-motion` (installed for UI transitions)
- **Primary Layout/Entrypoint**: `src/app/page.tsx`
  - Features sections: Hero, Technical Skills (iOS, Android, Cross-Platform, Backend), Selected Featured Apps, and Contact/Footer.
