# Daily Bible

Foundation for a structured, gamified Bible-learning platform built with Next.js, React, TypeScript, Tailwind CSS, and Supabase.

## Phase 1 status

This phase establishes the application foundation only:

- Next.js App Router with strict TypeScript
- Tailwind CSS design tokens and bundled Fraunces, Public Sans, and IBM Plex Mono fonts
- A responsive public application shell, error page, and not-found page
- Separate Supabase browser and server clients
- Next.js 16 Proxy-based Supabase session refresh and secure cookie propagation
- Empty, clearly marked boundaries for future routes and domain modules

Feature screens, lesson content, database schema, RLS policies, and gamification rules are intentionally not implemented yet. Empty directories contain `.gitkeep` files; they are not placeholder pages.

## Technology

| Tool | Version |
| --- | --- |
| Next.js | 16.5.3 |
| React / React DOM | 19.3.1 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 4.3.5 |
| Supabase JS / SSR | 2.120.1 / 0.12.7 |
| ESLint | 9.39.5 |

TypeScript 5.9 and ESLint 9 are pinned to releases supported by the current `eslint-config-next` dependency tree. npm may print an ESLint 9 retirement warning: ESLint 10 is not yet supported by the current React, import, and JSX-a11y plugin peer ranges, so forcing it would create an invalid dependency tree. Revisit this pin when those plugins support ESLint 10. Fontsource packages bundle the approved fonts locally, so builds do not depend on Google Fonts network requests.

## Run locally

Prerequisites: Node.js 20.9 or newer (Node.js 22 LTS recommended) and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The public shell runs without Supabase credentials. To use Supabase Auth or data APIs, fill in both values in `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Restart the development server after changing environment variables. `.env.local` is gitignored and must never be committed.

### Supabase security boundaries

- `lib/supabase/client.ts` creates the browser client with the public project URL and publishable key.
- `lib/supabase/server.ts` creates a request-specific server client for Server Components, Server Actions, and Route Handlers. It is protected by the `server-only` package.
- `proxy.ts` and `lib/supabase/proxy.ts` refresh and validate cookie sessions with `supabase.auth.getClaims()` when Supabase is configured.
- Cookie writes update both the request and response. Supabase's anti-caching headers are copied to the response so authenticated responses are not stored by a shared cache.
- Auth cookies use `Path=/`, `SameSite=Lax`, and `Secure` in production. They remain browser-readable because the Supabase browser client must access the session.
- No service-role or secret key is needed for this phase. Never expose such a key through a `NEXT_PUBLIC_` variable or browser-imported module.
- The Proxy is not an authorization layer. Every future protected page, action, and route handler must independently verify `getClaims()` before trusting user identity; never trust an unverified `getSession()` result for authorization.

See the [Supabase Next.js SSR guide](https://supabase.com/docs/guides/auth/server-side/nextjs) for the integration pattern.

## Verification commands

```bash
npm run typecheck  # Strict TypeScript without emitting files
npm run lint       # ESLint with Next.js core-web-vitals and TypeScript rules
npm run build      # Optimized production build
npm run check      # All three checks in sequence
npm run start      # Serve the production build after `npm run build`
```

## Project structure

```text
app/
  (marketing)/page.tsx       Public foundation shell
  (auth)/                    Future auth routes
  onboarding/                Future onboarding route
  home/                      Future authenticated home route
  lesson/[lessonId]/         Future lesson route
  review/                    Future review route
  progress/                  Future progress route
  layout.tsx                 Metadata, fonts, and shared shell
  globals.css                Tailwind and approved design tokens
  error.tsx                  Recoverable route error UI
  not-found.tsx              Functional 404 UI
actions/                     Future protected Server Actions
lib/supabase/                Browser, server, config, and Proxy adapters
components/
  ui/                        Shared shell and brand components
  lesson/                    Future lesson components
  review/                    Future review components
  progress/                  Future progress components
bible-provider/              Future Scripture provider abstraction
gamification/                Future server-side reward domain logic
srs/                         Future simplified spaced repetition domain logic
supabase/                    Future migrations, RLS, and seeds
content/beginner-path/       Future version-controlled lesson content
types/                       Future shared domain types
tests/                       Future automated tests
proxy.ts                     Next.js 16 request/session entry point
```

Domain rules must remain outside React components. Lesson records must use stable UUIDs and Scripture references resolved through the future BibleProvider; raw Bible text must not be stored inside lesson records.

## Deployment

The app can be deployed to Vercel without an additional backend service. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the Vercel project environment when Supabase features are enabled. Use HTTPS in production so Secure auth cookies are accepted.
