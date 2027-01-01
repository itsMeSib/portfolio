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

## Publication Rule (Mandatory)
All future changes must follow this workflow:

1. **Never commit or push directly to `main`.** All work must happen on a separate feature branch.
2. **Always create a Pull Request** before merging anything into `main`.
3. **The user (Shahzaib Iqbal Bhatti) is the final publisher.** Claude Code must never merge a PR or push to `main` without the user's explicit go-ahead.
4. Claude Code may commit locally to a feature branch and push that branch for review, but the final merge/publish to `main` is the user's decision only.

## Pipeline & Agent Rules
- **Pause on Uncertainty**: If any agent (Planner, Coder, Tester, etc.) in a feature pipeline has open questions, requires clarification, or needs input from the user to proceed, they must stop the flow immediately, surface the questions to the user, and wait for a response before continuing to the next stage.
- **Validation**: Agents must verify that the output of the previous stage is complete and confirmed before starting their own task.
