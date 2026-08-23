# Testing

Ausführen: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`. Cross-Tenant- und Schreibrechte werden durch Domain-Policy-Tests, serverseitige Guards und Playwright-Journeys abgedeckt.

Standardmäßig startet Playwright den lokalen Entwicklungsserver unter `http://127.0.0.1:3000`. Gegen einen bereits laufenden Server können die Tests beispielsweise so ausgeführt werden:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:3100 PLAYWRIGHT_SKIP_WEBSERVER=1 pnpm test:e2e
```
