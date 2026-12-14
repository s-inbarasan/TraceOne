# TraceOne

TraceOne is an AI-powered backend-solving workspace. The repository contains a Next.js application with a provider-aware AI integration layer and supporting account, data and interface components.

## Project overview

The application is built with the Next.js App Router and React. Its dependency stack includes the Google GenAI SDK, Supabase SSR/client libraries and Octokit, alongside the UI and form-validation libraries used by the interface.

The repository's current implementation includes API-key and provider-routing work. Available providers and operations depend on the server-side configuration; this README does not assume every provider is enabled in every deployment.

## Technology

- Next.js 16
- React 19 and TypeScript
- Google GenAI SDK
- Supabase
- Octokit
- Tailwind CSS
- Zod and React Hook Form

## Local development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Repository layout

- `app/` — application routes and server endpoints
- `components/` — reusable interface components
- `hooks/` — React hooks
- `lib/` — shared utilities and integration logic
- `supabase/` — database-related assets
- `public/` — static assets

## Configuration and security

Use `.env.example` as the configuration reference. Keep provider API keys, Supabase secrets and other credentials on the server or in the hosting provider's secret store. Never commit production keys.
