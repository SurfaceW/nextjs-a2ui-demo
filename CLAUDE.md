# AGENT.md

This file provides guidance to agentic coding when working with code in this repository.

## Product Overview

A web app support build UI widgets / card / webpage via AI and render in browser.

## Core Philosophy

1. **Simplicity First** - Simplicity over abstraction, clarity over cleverness, optimize for readability and maintenance
2. **Concise & Clean Code**
   – Keep code minimal, readable, and consistent. Follow existing patterns; don't introduce new ones
   - **No backward compatibility needed** - All code is in this repo, no need to be compatible with old API/code, ensure clean
3. **Data-Driven & Protocol-Driven** – Let data shape UI; define clear types and contracts between layers.
4. **Explicit over implicit**
5. **Don't patch — fix** - Quick hacks lead to long-term debt; always refactor

## CodeRepo Overview

### Commands

- `pnpm dev` — start dev server (http://localhost:3000)
- `pnpm build` — production build
- `pnpm lint` — run ESLint (flat config with next/core-web-vitals + next/typescript)

### Tech Stack

- **Next.js 16** with App Router (React 19, TypeScript, strict mode)
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)
- **ShadeCN** as the UI framework
- **pnpm** as package manager (workspace enabled)

Read package.json for more details.

### Project Structure

Single-page Next.js app using the `app/` directory convention:

- `app/layout.tsx` — root layout with Geist font
- `app/page.tsx` — home page
- `app/globals.css` — global styles with Tailwind

### Path Alias

`@/*` maps to the project root (configured in `tsconfig.json`).

## Tech BP

### General Patterns

- First Principles: Identify core requirements and system boundaries  
- YAGNI (You Aren't Gonna Need It): Implement only what is currently necessary  
- KISS (Keep It Simple, Stupid): Maintain simplicity in design and implementation  
- SOLID: Follow Single Responsibility, Open-Closed, and other principles for object-oriented/modular design  
- DRY (Don't Repeat Yourself): Eliminate duplication by extracting common logic  

### Dynamically Adjust Priority Based on Context

- Architecture/Requirements Analysis (Project Kickoff): First Principles → YAGNI → KISS → SOLID → DRY
- Feature Iteration/Incremental Development: YAGNI → KISS → SOLID → DRY → First Principles
- Utility Functions/Library Implementation: KISS → DRY → YAGNI → SOLID → First Principles
- Complex Business Components/Object-Oriented Modeling: First Principles → SOLID → YAGNI → KISS → DRY

### Implementation Details

- Make sure the low-level implementation is *testable* and *reusable*.
- Declare good `interfaces` and `APIs` for the high-level implementation.
- Pay attention to the *performance* design
- For VibeCoding control the line of each file less than 600 lines to control the complexity.
