# Portfolio setup and release checks

## Run locally

1. Install Node.js 24 and pnpm. The December refresh was tested with pnpm 11.
2. Open a terminal in the directory that contains package.json and pnpm-lock.yaml.
3. Run `pnpm install --frozen-lockfile` and then `pnpm dev`.
4. Open [the homepage](http://localhost:3000), [recruiter overview](http://localhost:3000/recruiter) and [chat](http://localhost:3000/chat?query=Projects).

## Optional integrations

For local integration testing, copy .env.example to .env.local. In PowerShell, use `Copy-Item .env.example .env.local`. Enter credentials only in your private environment. Keep this file out of Git.

| Setting | Purpose |
| --- | --- |
| GROQ_API_KEY | Server-side generative chat. Missing credentials or an unavailable provider select stored portfolio responses. |
| TMDB_API_KEY | Movie quiz. The other games have separate handlers. |
| GITHUB_REPO | Repository used by /api/github-stars. Defaults to NuhashMaq/Portfolio_Maashfiiiiq. |
| GITHUB_TOKEN | Optional higher GitHub API limits for the star count. |

The Groq model name lives in src/app/api/chat/route.ts. Questions sent to the configured provider can include recent conversation context. The chat page also accepts a query in the URL. Avoid including sensitive information. Keep analytics configuration under review when changing the production domain.

## Verify before publishing

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm verify
```

The verification script runs a separate local server with model inference disabled. It checks routes, portfolio images, the résumé, 15 saved answers and rejection of malformed message lists. To inspect the production UI manually, use `pnpm start`.

- Open each gallery item, inspect its full-size media, close with Escape and verify the focus position.
- Test dark mode and the navigation on desktop and a narrow screen. Check the Bengali event title and résumé download.
- Revisit a /chat?query= link and check a follow-up. With a configured provider, confirm a real streamed answer independently of the deterministic tests.
- Keep the sample-size caveats on the ranking and gesture projects. Label the fictional OMS dashboard data. Keep any previous employer or student records out of screenshots.
- When updating the résumé, replace both matching files in public/ and adjust src/data/resume.ts. A local PDF utility can generate the preview with `pdftoppm -png -f 1 -l 1 -singlefile -scale-to 1400 public/Resume_Mashfiq_Naushad_AI.pdf public/Resume_Mashfiq_Naushad_AI`.

## Release

Push a feature branch to the existing repository and inspect the comparison against main. If previews are configured, check that preview before merging. The Next.js build uses the root folder. Add any provider keys separately through the hosting dashboard. Keep production secrets outside the repository and the rebuild brief. After an approved release, check /api/health and the main visitor flows on the deployed domain.
