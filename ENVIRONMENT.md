# TraceOne environment configuration

The repository's checked-in `.env.example` currently documents the following variables.

| Variable | Required for | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase-backed app | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase-backed app | Supabase anon/public key |
| `GEMINI_API_KEY` | AI Studio / Gemini runtime | Gemini credential for the configured runtime |
| `APP_URL` | Hosted app / OAuth callbacks | Canonical application URL used by runtime integrations |
| `TRACEONE_API_KEY_ENCRYPTION_KEY` | Provider-key storage | Server-only base64-encoded 32-byte AES-256-GCM key |

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Set the Supabase project URL and anon key.
3. Set `APP_URL` to the local development origin when testing callback-dependent flows.
4. Configure provider keys through the application settings only after the storage implementation has been reviewed and secured.
5. Add GitHub OAuth settings and any additional integration secrets required by the route being tested. The checked-in example is not an exhaustive list of every possible deployment secret.

## Public and private values

Variables prefixed with `NEXT_PUBLIC_` are included in browser-visible application code. They must contain only values intended for public client use, such as the Supabase anon key. Never expose a Supabase service-role key, GitHub client secret, GitHub access token or AI provider secret through a public variable.

## Provider-key encryption

The server encrypts provider credentials with AES-256-GCM before writing them to `api_keys.encrypted_key`.

1. Generate a key with `openssl rand -base64 32`.
2. Add it to your local `.env.local` as `TRACEONE_API_KEY_ENCRYPTION_KEY`.
3. Add the same value to the server environment in Vercel (Production, Preview and Development as appropriate).
4. Keep the value stable across deployments. Losing or changing it makes existing encrypted keys undecryptable.
5. Never use a `NEXT_PUBLIC_` prefix or commit the generated secret.

The old implementation stored provider keys as plaintext. Legacy rows are intentionally rejected by the new code. Remove and re-enter each saved provider key after configuring the new secret, and rotate any credential that was previously stored by the old implementation.
