# TraceOne architecture

This document follows the current Next.js routes and service modules.

## High-level request flow

```text
Browser
  │
  ▼
Next.js App Router
  ├── Marketing pages
  ├── Authentication routes
  └── Dashboard workspace
        │
        ├── Projects and incidents
        ├── Pull requests and settings
        └── API routes
              ├── AI provider routing
              ├── Provider key management
              ├── GitHub repository access
              ├── Incident operations
              ├── Logs and patches
              └── Project operations
                    │
                    ▼
            Supabase Auth + PostgreSQL
                    │
                    ├── Workspace data
                    ├── Provider configuration
                    └── User-linked API key records

AI adapter layer ──► Gemini / OpenAI / Anthropic / NVIDIA / Groq
GitHub service ────► GitHub API
```

## Application areas

| Path | Responsibility |
| --- | --- |
| `app/(marketing)/` | Public landing, privacy and terms pages |
| `app/(auth)/` and `app/auth/` | Authentication flows |
| `app/(dashboard)/` | Dashboard, onboarding, projects, incidents, pull requests and settings |
| `app/api/ai/` | Authenticated AI request routing |
| `app/api/keys/` | Provider list and user API-key management |
| `app/api/github/` | GitHub connection, repository, file and pull-request endpoints |
| `app/api/incidents/` | Incident API endpoints |
| `lib/services/ai-adapters.ts` | Provider discovery and generation adapters |
| `lib/services/github.ts` | GitHub API integration helpers |
| `lib/context/` | Workspace state and client context |
| `lib/supabase/` | Browser and server Supabase clients |
| `supabase/migrations/` | Database schema migrations |

## AI request lifecycle

1. The API route creates a server-side Supabase client and checks the signed-in user.
2. It resolves the requested provider from the request or model name.
3. It looks up the provider and the current user's configured key record.
4. It selects the matching adapter and discovers models when needed.
5. It calls the provider adapter and returns the generated response.
6. For certain missing/deprecated model errors, the route invalidates the model cache and retries with a rediscovered model.

Provider availability and model selection are runtime-dependent. A provider being listed in the UI does not guarantee that the user's account has access to every model.

## GitHub workflow

The marketing page describes connecting a repository, retrieving source context, investigating a stack trace, reviewing a proposed patch and creating a pull request. Treat any generated patch as untrusted until a developer reviews the diff and tests the result.

## Data and trust boundaries

- Supabase Auth is used to identify the current user in protected API routes.
- Workspace and provider configuration is stored through Supabase.
- GitHub and AI-provider credentials must be treated as secrets.
- Incident logs may contain personal data, access tokens or proprietary source details. Use sanitised test fixtures during development.
- Provider API keys are encrypted in the server runtime with AES-256-GCM before persistence. The server-only `TRACEONE_API_KEY_ENCRYPTION_KEY` must be configured. Legacy plaintext rows require the user to re-enter their key; see [SECURITY.md](./SECURITY.md).

