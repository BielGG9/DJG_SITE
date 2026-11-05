---
name: commit-per-task
description: >-
  Executes workflows where every individual task is strictly validated (lint, types, tests, build)
  and scanned for secrets/sensitive data before being recorded as an atomic git commit.
  Enforces zero-tolerance for security leaks, hardcoded credentials, and broken code.
---

# Commit Per Task & Security Guardrails (Atomic Task Commits)

This skill enforces a rigorous, atomic, task-driven development workflow with zero tolerance for security leaks, broken builds, or dirty commits. Every discrete unit of work must be isolated, validated, scanned for sensitive data, and recorded in a clean Git commit before moving to the next.

---

## 1. Zero-Leak Security Protocols (CRITICAL)

Under no circumstances should any sensitive data, secrets, or credentials ever enter Git history or be exposed:

### Prohibited Content (Never Commit or Expose)
- **API Keys & Secrets**: OpenAI, Anthropic, Stripe, Resend, Google, AWS, Azure, etc.
- **Database Credentials & Connection Strings**: e.g., `postgres://user:password@host...`, `mongodb+srv://...`
- **Application Secrets**: `PAYLOAD_SECRET`, session cookies, JWT secret keys, auth tokens.
- **Private Keys & Certificates**: `.pem`, `.key`, `.pfx`, `.crt`, SSH keys.
- **Environment & Local Files**: `.env`, `.env.local`, `.env.*.local`, `.env.production`, `.env.staging`, `credentials.json`, `service-account*.json`.
- **Sensitive PII / Confidential Data**: Real customer/user emails, phone numbers, addresses, internal IPs.

### Anti-Leak Rules
1. **Never use blind staging**: NEVER run `git add .` or `git add -A`. Always stage explicit files (`git add src/path/file.ts`).
2. **Pre-Staging Diff Inspection**: Always run `git diff` on the target files before staging and scan specifically for:
   - Hardcoded strings matching passwords, tokens, API keys, or secrets.
   - Accidental removal of `.gitignore` rules or accidental addition of untracked secret files.
   - Dummy secrets placed in code that look like real keys (use environment variables `process.env.VAR_NAME` instead).
3. **Pre-Commit Staged Inspection**: Always run `git diff --staged` to verify exactly what is staged immediately prior to running `git commit`.
4. **Environment Variables**: All secrets must reside exclusively in `.env` (which must be ignored in `.gitignore`). Use `.env.example` with blank or placeholder values (e.g. `PAYLOAD_SECRET=your_secret_here`) when documenting required variables.
5. **No Secret Printing**: Never print `.env` files or decrypted secrets into logs, commands, or chat responses.

---

## 2. Rigorous Validation Standards

A commit can only be created if the code is in a 100% healthy, working state.

### Mandatory Pre-Commit Validation Checks
Before committing any task, execute:
1. **Type Checking**:
   - Run typecheck (e.g., `pnpm run typecheck`, `npm run typecheck`, or `npx tsc --noEmit`).
   - Fix all type errors. Zero tolerance for unhandled TypeScript compilation errors.
2. **Linting & Code Quality**:
   - Run linter (e.g., `pnpm run lint` or `npm run lint`).
   - Address all errors and warnings introduced by the changes.
3. **Build or Subsystem Check**:
   - When modifying configuration, schema collections (Payload CMS), or Next.js core files, verify build viability (e.g., `pnpm run build` or targeted test).
4. **Runtime & Functional Verification**:
   - Confirm that the specific task requirements are genuinely met and that no regressions were introduced to existing flows.

---

## 3. Atomic Workflow Lifecycle

Follow this cycle sequentially for every subtask:

```mermaid
flowchart TD
    Plan[1. Define / Select Single Subtask] --> Code[2. Implement Atomic Change]
    Code --> Validate[3. Rigorous Validation: Types / Lint / Build]
    Validate -->|Fails| Fix[Debug & Fix]
    Fix --> Validate
    Validate -->|Passes| SecScan[4. Security & Diff Audit: Scan for Secrets]
    SecScan -->|Leak Detected| CleanSec[Remove Secret & Move to .env]
    CleanSec --> SecScan
    SecScan -->|Clean| Stage[5. Explicit Staging of Specific Files]
    Stage --> VerifyStaged[6. Verify git diff --staged]
    VerifyStaged --> Commit[7. Conventional Commit]
    Commit --> Next{More Tasks?}
    Next -->|Yes| Plan
    Next -->|No| Done[Final Summary to User]
```

### Step-by-Step Execution:

#### Step 1: Subtask Isolation
- Break user requirements into a minimal, prioritized checklist.
- Select exactly **one** subtask to execute. Never begin a second task before the first is committed.

#### Step 2: Implementation
- Restrict edits strictly to the scope of this subtask.
- Never write hardcoded credentials in code; use `process.env.<VAR>` and reference `.env.example`.

#### Step 3: Rigorous Validation
- Run typecheck / lint commands.
- If any check fails, fix the code immediately. Do NOT bypass errors.

#### Step 4: Security Audit & Diff Review
- Check `git status` to see what changed.
- Run `git diff` to inspect every added line for credentials, sensitive tokens, debug dumps, or unexpected file touches.

#### Step 5: Explicit Staging
- Stage explicitly by path:
  ```bash
  git add <exact_file_1> <exact_file_2>
  ```
- Reject any attempt to stage `.env*`, credentials, or temporary files.

#### Step 6: Final Verification of Staged Changes
- Run:
  ```bash
  git diff --staged
  ```
- Confirm that only the expected files and lines are staged and no sensitive values are present.

#### Step 7: Atomic Conventional Commit
- Structure the commit message according to Conventional Commits:
  - `feat(<scope>): <short imperative description>`
  - `fix(<scope>): <short imperative description>`
  - `refactor(<scope>): <short imperative description>`
  - `test(<scope>): <short imperative description>`
  - `chore(<scope>): <short imperative description>`
- Execute:
  ```bash
  git commit -m "<type>(<scope>): <description>"
  ```
- Retrieve short hash: `git rev-parse --short HEAD`.

#### Step 8: Progress Confirmation & Loop
- Notify user of the completed subtask and commit hash.
- Mark the task done and proceed to the next subtask.

---

## 4. Emergency Protocol: Leak Remediation

If sensitive data was accidentally committed in the past or staged:
1. **If Staged (not committed yet)**:
   - Unstage immediately: `git restore --staged <file>` or `git reset HEAD <file>`.
   - Remove the secret from the file. Move secret to `.env`.
   - Ensure the secret file is listed in `.gitignore`.
2. **If Committed Locally (not pushed)**:
   - Immediately reset the commit: `git reset --soft HEAD~1`.
   - Remove the secret from working directory.
   - Clean git index and re-commit cleanly.
3. **If Pushed to Remote**:
   - Immediately notify the user so the credential can be revoked/rotated on the provider dashboard (AWS, Stripe, Database, etc.) without delay.
   - Rewrite git history using tools like `git-filter-repo` or BFG to purge the secret from all branches.

---

## 5. Pre-Commit Checklist

Every commit must pass all items below:
- [ ] No secrets, tokens, API keys, passwords, or connection strings in code or diff.
- [ ] No `.env`, `.pem`, `.key`, or credentials staged.
- [ ] Typecheck passes without errors.
- [ ] Linter passes without errors.
- [ ] Specific files staged explicitly (never `git add .`).
- [ ] Commit message follows Conventional Commits.
