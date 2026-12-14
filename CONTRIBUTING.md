# Contributing to TraceOne

TraceOne is an incident investigation and remediation workspace. Contributions should make the workflow easier to understand without weakening the review and permission boundaries around source repositories.

## Before opening a pull request

- Explain the problem and the affected workflow.
- Identify the routes, services or components changed.
- Include reproducible test steps.
- Add screenshots for visible interface changes.
- Run linting and a production build where practical.
- Update the relevant documentation when behaviour or configuration changes.

## AI and patch behaviour

- Treat model output as untrusted input.
- Keep the proposed patch visible and reviewable.
- Do not silently merge generated changes.
- Handle provider errors, rate limits and model retirement explicitly.
- Avoid logging prompts that contain secrets or proprietary source code.

## GitHub and permissions

- Request the minimum repository permissions required.
- Do not commit OAuth tokens or test credentials.
- Use disposable test repositories for pull-request tests.
- Make destructive operations explicit and require confirmation.

## Data handling

Use synthetic incident logs and test repositories. Remove access tokens, personal information, customer data and proprietary payloads from fixtures, screenshots and issue reports.
