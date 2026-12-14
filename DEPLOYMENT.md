# TraceOne deployment notes

TraceOne is a Next.js application. The production build and runtime are managed through the Next.js scripts in `package.json`.

## Build and run

```bash
npm install
npm run build
npm run start
```

For local development:

```bash
npm run dev
```

The default development port is 3000.

## Required service setup

Before enabling the full workflow, configure:

- A Supabase project with the migrations in `supabase/migrations/` applied.
- Supabase authentication settings and redirect URLs for the deployed origin.
- GitHub OAuth/application credentials and callback URLs for repository access.
- Provider access for the AI services you intend to use.
- Environment variables in the hosting provider's secret manager.

The exact GitHub callback and provider settings depend on the deployment URL and the integration flow enabled in the current source.

## Deployment checks

- Verify sign-in, sign-out and protected dashboard routes.
- Confirm Supabase Row Level Security and table policies.
- Test GitHub connection with a least-privilege test repository.
- Test provider model discovery with disposable API keys.
- Review API-key persistence before using real credentials.
- Use a test repository to review generated patches and pull requests.
- Verify logs do not contain tokens, provider keys or unredacted user payloads.

## Build caveat

The checked-in Next.js configuration currently sets `typescript.ignoreBuildErrors` to `true`. A successful build does not establish that all TypeScript errors have been resolved. Run a separate type-checking process before production release.
