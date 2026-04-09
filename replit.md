# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Yoga Studio Booking (mobile app)
- **Path**: `artifacts/yoga-studio/`
- **Type**: Expo (React Native)
- **Preview path**: `/`
- **Features**:
  - Home screen: upcoming yoga classes grouped by date, displayed as cards with style, level, instructor, time, spots
  - Class detail screen: full class info with Book/Cancel button, haptic feedback, animated button
  - Profile screen: booked classes list with cancel option
  - AsyncStorage-backed bookings (persists across sessions)
  - Two tabs: Classes + Profile (NativeTabs on iOS 26+, classic Tabs fallback)
- **Data**: Static class schedule in `data/classes.ts` (8 classes across 4 days)
- **State**: `context/BookingsContext.tsx` wraps all screens with AsyncStorage persistence

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
