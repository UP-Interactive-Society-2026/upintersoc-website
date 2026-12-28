# Contributing

These rules apply to every version of the site. For the current work and the deliverables of each team, read [Version 1](docs/v1.md).

## Make a change

1. Pull the latest `main` branch.
2. Create a branch with a name that describes your task.
3. Make small commits that contain only the work for that task.
4. Push your branch and open a pull request on GitHub.
5. Assign the project head and the head of your team as reviewers.
6. If the pull request has conflicts, resolve them.
7. Ask a reviewer for final approval.

At least one developer must review each pull request before the merge. GitHub blocks the merge until another person approves it.

## Checks

GitHub runs four checks on each pull request. To find problems before you push, run the same checks on your computer:

| Check | Command | What it finds |
| --- | --- | --- |
| ESLint | `npm run lint` | Code and accessibility mistakes |
| Prettier | `npm run format:check` | Files with the wrong format |
| TypeScript | `npm run typecheck` | Type errors |
| Build | `npm run build` | Problems that stop the site from building |

If Prettier fails, run `npm run format`. It corrects the files for you.

If you change `next.config.ts`, `wrangler.jsonc`, or a package version, also run `npm run cloudflare:preview`. It runs the site on your computer in the same way as Cloudflare.

## From pull request to live site

The hosting service is [Cloudflare](docs/adr/0002-host-on-cloudflare.md). It is not connected yet, so there are no preview links and no live site. Until then, QA runs the branch on a computer. The [README](README.md) explains how.

After the hosting service is connected, each change follows these steps:

1. The hosting service creates a preview link for your pull request.
2. QA tests the preview link.
3. If QA finds a problem, fix it in the same pull request.
4. A reviewer approves the pull request.
5. Merge the pull request into `main`. GitHub combines its commits into one. The live site then updates automatically.

Nobody can push directly to `main`, because every change to `main` goes live.

## Commit messages

Write each commit message in this format:

```
task_label: brief and concise description
```

For example: `feat: add the About page`.

| Label | Use it for |
| --- | --- |
| `feat` | New modules and pages |
| `enh` | Code or style improvements, and the removal of logs |
| `fix` | Corrections to logic and errors |
| `integ` | API calls and connections to external services |
| `docs` | Documentation |
| `chore` | Project setup, checks, and package updates |
