# Contributing to Cuebrim Community

Browse the [good first issues](https://github.com/Sarbansah07/Cuebrim-Community/labels/good%20first%20issue) and check for an existing pull request. A short comment about your approach can help others avoid duplicate work. For a large feature, open an issue before investing time in it.

## Set up a fork

Fork the repository on GitHub. With Node.js 24, npm and Git installed on Windows, replace YOUR-USERNAME with your GitHub username and run

```powershell
git clone https://github.com/YOUR-USERNAME/Cuebrim-Community.git
cd Cuebrim-Community
git switch -c improve-practice
npm ci
npm start
```

## Find the relevant files

For Windows audio reports, follow the [microphone checklist](docs/microphone-checks.md). The in-app check is still pending.

| Area | Files | Check before submitting |
| --- | --- | --- |
| Exercises | [src/drills.ts](src/drills.ts) | Check each expected answer by hand. |
| Notebook and timer | [src/app.tsx](src/app.tsx), [src/style.css](src/style.css) | Try Tab, Enter and Ctrl+S with fictional notes. |
| Storage | [desktop/journal.ts](desktop/journal.ts) | Preserve topic IDs and test failures as well as successful saves. |
| Desktop boundary | [desktop/main.ts](desktop/main.ts), [desktop/preload.ts](desktop/preload.ts) | Validate the sender and inputs. Keep the renderer sandboxed. |
| Tests | [tests/notebook.test.cjs](tests/notebook.test.cjs), [scripts/smoke.mjs](scripts/smoke.mjs) | Use temporary data and check that your test detects the original bug. |

## Verify the change

Start with a reproducible problem or a small drill. Include the input, expected result and an explanation of the edge case. Use examples you can share under AGPL-3.0-or-later.

1. If you add a drill, register its stable identifier in `desktop/journal.ts`. Preserve existing identifiers so saved notebooks remain readable.
2. Add tests for changed behavior, including one failure case.
3. Run `npm test` to type-check, build and run unit tests. For desktop changes, run `npm run smoke` on Windows. If you cannot run a check, say so in the pull request.

## Send a pull request

Push your branch to your fork and open a pull request against `main`. Link the issue, explain what changes for the learner, and list the checks you ran. Include a screenshot with fictional data for a visible change. If you used AI assistance, describe what it helped with and what you verified yourself.

Keep the renderer offline. Avoid new permissions, arbitrary code execution, telemetry, personal notes and credentials. Do not attach local profile directories to issues. Follow the [security policy](SECURITY.md) for private reports.
