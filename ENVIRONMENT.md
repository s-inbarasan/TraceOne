# TraceOne environment configuration

The repository's checked-in `.env.example` currently documents the following variables.

| Variable | Required for | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase-backed app | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase-backed app | Supabase anon/public key |
| `GEMINI_API_KEY` | AI Studio / Gemini runtime | Gemini credential for the configured runtime |
| `APP_URL` | Hosted app / OAuth callbacks | Canonical application URL used by runtime integrations |

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Set the Supabase project URL and anon key.
3. Set `APP_URL` to the local development origin when testing callback-dependent flows.
4. Configure provider keys through the application settings only after the storage implementation has been reviewed and secured.
5. Add GitHub OAuth settings and any additional integration secrets required by the route being tested. The checked-in example is not an exhaustive list of every possible deployment secret.

## Public and private values

Variables prefixed with `NEXT_PUBLIC_` are included in browser-visible application code. They must contain only values intended for public client use, such as the Supabase anon key. Never expose a Supabase service-role key, GitHub client secret, GitHub access token or AI provider secret through a public variable.

## Credential storage warning

The current `app/api/keys/route.ts` writes the submitted provider key directly to the `encrypted_key` database column. No encryption step is visible in that route before persistence. Do not configure valuable production credentials until the storage path, database permissions and encryption-at-rest approach have been reviewed.
