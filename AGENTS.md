<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Strict Project Rules: Security & Atomic Commits

## 1. Zero-Leak Security & Credential Protection (MANDATORY)
- **NEVER hardcode, print, or commit sensitive credentials**: This includes API keys, database connection strings, JWT/Payload secrets, passwords, private keys (`.pem`, `.key`, `.pfx`), webhook secrets, and authentication tokens.
- **NEVER stage environment files**: `.env`, `.env.local`, `.env.*.local`, `.env.production`, `credentials.json`, `service-account*.json` must remain ignored in `.gitignore` and NEVER added to Git.
- **NEVER execute blind staging**: Do NOT run `git add .` or `git add -A`. Always stage specific files explicitly (`git add <path/to/file>`).
- **Inspect Diffs Before Commits**: Run `git diff --staged` before committing to verify that no sensitive strings, keys, or unexpected files were included.
- **Secret Values in Chat / Logs**: Never output the actual values of environment secrets in chat, terminal commands, or logs.

## 2. Rigorous Atomic Commits Per Validated Task
- **One Task = One Commit**: Each subtask must be isolated. Never bundle multiple features, fixes, or refactors into a single commit.
- **Strict Validation Prior to Commit**: Before committing any task, verify that:
  1. TypeScript typecheck passes (`tsc --noEmit` or project typecheck).
  2. Linter passes without errors (`npm run lint` or `pnpm run lint`).
  3. Tests / functional sanity checks pass.
- **No Broken Commits**: Never commit broken, unvalidated, or failing code. If a check fails, resolve it before committing.
- **Conventional Commits**: Commit messages must adhere to Conventional Commits: `<type>(<scope>): <concise description>` (e.g. `feat: ...`, `fix: ...`, `refactor: ...`, `chore: ...`).


<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
