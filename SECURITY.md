# Security policy

TraceOne integrates with AI providers, Supabase and GitHub. Security issues can affect provider credentials, source-code access, incident logs and generated pull requests.

## Private reporting

Do not disclose a suspected vulnerability in a public issue. Contact the repository owner through the GitHub profile and include the affected route, reproduction steps using test data and a concise impact assessment.

## Current credential-storage warning

The current provider-key API route accepts an `api_key` value and writes it directly to the Supabase `api_keys.encrypted_key` field. The inspected route does not encrypt the value before persistence. The database column name is not proof of encryption.

Until this is corrected and independently reviewed:

- Do not use valuable production provider keys.
- Do not assume provider keys are encrypted at rest by this application.
- Review Supabase table access policies and database backups.
- Use disposable credentials for testing and rotate them after testing.

## Other sensitive data

Treat GitHub tokens, OAuth credentials, source files, incident payloads, logs and AI prompts as confidential. Use least-privilege access, sanitised test data and server-side secrets. Never commit credentials or attach production logs to public issues.

## AI-generated changes

AI-generated diagnoses and patches can be incorrect or incomplete. Require a human review and appropriate tests before merging a generated pull request.
