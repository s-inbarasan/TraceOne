<div align="center">

# TraceOne

**From noisy API logs to a reviewed fix — one incident workflow.**

[Live application](https://trace-one-ai.vercel.app) · [Repository](https://github.com/s-inbarasan/TraceOne) · [Portfolio](https://cook-inbarasan.vercel.app/)

</div>

<p align="center">
  <img src="https://image.thum.io/get/width/1280/crop/760/https://trace-one-ai.vercel.app/" alt="Screenshot of the TraceOne landing page" width="100%" />
</p>

---

## What is TraceOne?

TraceOne is an AI-assisted incident investigation workspace for developers. It brings API error context, incident tracking, connected source repositories and AI-assisted code analysis into one workflow.

The goal is to reduce the back-and-forth between log dashboards, source code and GitHub when investigating a backend failure.

## The workflow

```text
API / application logs
        │
        ▼
Incident intake and grouping
        │
        ▼
Select a project and inspect context
        │
        ▼
AI-assisted root-cause investigation
        │
        ▼
Review proposed code changes and diff
        │
        ▼
Create a GitHub pull request for human review
```

The marketing page describes this as a pipeline from log ingestion to incident analysis and pull-request generation. The application also includes dashboard areas for projects, incidents, pull requests, settings and onboarding.

## Main areas

### 🚨 Incident workspace

The dashboard includes incident-oriented views for investigating reported failures. The API route structure includes incident operations, while the service layer contains incident-related helpers.

### 🧠 Provider-aware AI analysis

The AI API route resolves a provider, checks the signed-in user's configured provider entry, discovers available models and sends the investigation prompt through a provider adapter.

The adapter layer currently contains integrations for:

- Google Gemini
- OpenAI
- Anthropic
- NVIDIA
- Groq

Actual provider availability depends on the adapter implementation, provider account access, model availability and the user's configuration. Model discovery can fail when a provider changes its API or retires a model.

### 🧩 GitHub-connected projects

The GitHub integration is used to connect repositories and retrieve source context for an investigation. The API route structure includes repository connection, file access, pull-request and synchronisation endpoints.

Generated changes should be treated as proposals. Review the diff, permissions and side effects before merging anything into a real project.

### 🗂️ Workspace and project management

The dashboard includes project views, project-level context, settings and onboarding. Supabase is used for authentication and application data.

## Technology

| Area | Technology |
| --- | --- |
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI primitives | Radix UI, custom components |
| AI integrations | Google GenAI SDK and provider adapters |
| Authentication and data | Supabase SSR and Supabase client |
| GitHub integration | Octokit |
| Validation | Zod, React Hook Form |
| Motion and icons | Framer Motion, Motion, Lucide React |

## Run locally

### Requirements

- Node.js compatible with the Next.js version in `package.json`
- npm
- A Supabase project
- Provider API keys for the AI providers you want to test
- A GitHub OAuth app or GitHub integration configuration for repository-connected features

### Setup

```bash
git clone https://github.com/s-inbarasan/TraceOne.git
cd TraceOne
npm install
```

Create a local `.env.local` file based on [`.env.example`](./.env.example). Configure the required Supabase values and any provider or OAuth settings used by the feature you are testing.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the production application |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |
| `npm run clean` | Removes the Next.js build output |

Note: the current `next.config.ts` sets `typescript.ignoreBuildErrors` to `true`. A successful production build therefore should not be treated as proof that TypeScript validation passed.

## Environment configuration

See [ENVIRONMENT.md](./ENVIRONMENT.md) for the configuration reference. Never commit `.env.local`, provider API keys, Supabase service-role keys, GitHub tokens or OAuth client secrets.

## Repository map

```text
TraceOne/
├── app/
│   ├── (auth)/             # Authentication routes
│   ├── (dashboard)/        # Dashboard, projects, incidents and settings
│   ├── (marketing)/        # Public landing, privacy and terms pages
│   └── api/                # AI, GitHub, incidents, keys, logs and projects APIs
├── components/
│   ├── layout/             # Shared layout components
│   └── ui/                 # Reusable interface primitives
├── hooks/                  # React hooks
├── lib/
│   ├── context/             # Workspace state
│   ├── services/            # AI adapters, GitHub, incidents and projects
│   ├── supabase/            # Browser and server Supabase clients
│   └── utils/               # Shared utilities
├── supabase/
│   └── migrations/          # Database schema migrations
├── proxy.ts                 # Request proxy/middleware integration
└── next.config.ts           # Next.js configuration
```

## Project documentation

- [Architecture and request flow](./ARCHITECTURE.md)
- [Environment configuration](./ENVIRONMENT.md)
- [Deployment notes](./DEPLOYMENT.md)
- [Contributing guide](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)

## Security and operational limitations

TraceOne connects to source repositories and third-party AI providers. Treat repository access, OAuth tokens, provider credentials, logs and incident payloads as sensitive.

**Provider-key handling:** provider credentials are now encrypted on the server with AES-256-GCM before persistence. Configure the server-only `TRACEONE_API_KEY_ENCRYPTION_KEY` environment variable before saving keys. Keys stored by the previous plaintext implementation are rejected; remove and re-enter them, and rotate any credential that may have been exposed. See [ENVIRONMENT.md](./ENVIRONMENT.md) and [SECURITY.md](./SECURITY.md).

AI-generated root-cause analysis and code changes can be wrong. A generated patch is not a verified fix. Keep a human review step before opening or merging changes into production repositories.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request. Include the affected route or workflow, test steps and screenshots for UI changes. Never attach real production logs, access tokens or private source files to an issue.

## Security

Please use the private reporting instructions in [SECURITY.md](./SECURITY.md) for suspected vulnerabilities.

---

<div align="center">

Built by **Inbarasan** · [Portfolio](https://cook-inbarasan.vercel.app/)

<a href="https://buymeacoffee.com/inbarasan"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="48" /></a>

</div>
