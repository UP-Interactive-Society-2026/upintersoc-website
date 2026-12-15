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

At least one developer must review each pull request before the merge.

## From pull request to live site

1. The hosting service creates a preview link for your pull request.
2. QA tests the preview link.
3. If QA finds a problem, fix it in the same pull request.
4. A reviewer approves the pull request.
5. Merge the pull request into `main`. The live site then updates automatically.

Do not push directly to `main`, because every change to `main` goes live.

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
