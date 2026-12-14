# Security policy

TraceOne integrates with AI providers, Supabase and GitHub. Security issues can affect provider credentials, source-code access, incident logs and generated pull requests.

## Private reporting

Do not disclose a suspected vulnerability in a public issue. Contact the repository owner through the GitHub profile and include the affected route, reproduction steps using test data and a concise impact assessment.

## Provider API-key storage

Provider keys are encrypted in the Next.js server runtime with AES-256-GCM before being written to `api_keys.encrypted_key`. Each value uses a fresh 96-bit IV and an authentication tag. The encryption key is read only from the server-side `TRACEONE_API_KEY_ENCRYPTION_KEY` environment variable.

Deployment requirements:

- Set `TRACEONE_API_KEY_ENCRYPTION_KEY` to a base64-encoded 32-byte random key (generate with `openssl rand -base64 32`).
- Keep the same value across every app instance and deployment slot that must decrypt existing records.
- Never prefix it with `NEXT_PUBLIC_`, commit it, or send it to the browser.
- Restrict database access with user-scoped row-level security and keep service-role credentials server-only.
- Existing rows written by the old plaintext implementation are deliberately rejected. Remove those saved keys and re-enter them after configuring the encryption secret. Rotate any provider key that was previously stored by the old implementation.

AES-GCM protects the database value from disclosure without the server secret; it does not protect a compromised running server or a compromised user session. Review access controls, backups and logs separately.
 
## Other sensitive data

Treat GitHub tokens, OAuth credentials, source files, incident payloads, logs and AI prompts as confidential. Use least-privilege access, sanitised test data and server-side secrets. Never commit credentials or attach production logs to public issues.

## AI-generated changes

AI-generated diagnoses and patches can be incorrect or incomplete. Require a human review and appropriate tests before merging a generated pull request.
