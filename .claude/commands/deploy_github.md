# Deploy to GitHub Pages

Deploy the Interactive Treasure Box Game to GitHub Pages for account **belliwu** (email: belliwu56@gmail.com).

- **Target repo**: `belliwu/cloud_code_teasure_game`
- **Live URL**: `https://belliwu.github.io/cloud_code_teasure_game/`
- **Deploy branch**: `gh-pages`

---

## Task List Setup

Before starting any steps, use the TaskCreate tool to create the following tasks so the user can track progress visually with Ctrl+T:

1. `[Step 0] Check Dev Environment Tools`
2. `[Step 1] Verify GitHub CLI Login`
3. `[Step 2] Configure Git Identity`
4. `[Step 3] Ensure Repo Exists`
5. `[Step 4] Initialize Git and Set Remote`
6. `[Step 5] Push Source Code to main Branch`
7. `[Step 6] Build with GitHub Pages Base URL`
8. `[Step 7] Deploy build/ to gh-pages Branch`
9. `[Step 8] Enable GitHub Pages`
10. `[Step 9] Verify Deployment`
11. `[Step 10] Create GitHub Issue`
12. `[Step 11] Report Result`

Mark each task `in_progress` when you begin it, and `completed` immediately when it succeeds. If a step is blocked (e.g. login required), leave it `in_progress` and inform the user before continuing.

---

## Step 0 — Check Dev Environment Tools

Mark task `[Step 0]` as `in_progress`.

Run the following checks in parallel to verify all required tools are available:

```bash
git --version
gh --version
node --version
npm --version
npx --version
```

For each tool, evaluate the result:

| Tool | Minimum Required | If Missing |
|------|-----------------|------------|
| `git` | any | Install via `sudo apt-get install git` (WSL/Linux) or from https://git-scm.com |
| `gh` | v2.0+ | Install via `sudo apt install gh` or follow https://cli.github.com/manual/installation |
| `node` | v18+ | Install via `nvm install --lts` or https://nodejs.org |
| `npm` | v9+ | Comes with Node.js — reinstall Node if missing |
| `npx` | v9+ | Comes with npm — run `npm install -g npm` to update |

- If **all tools are present**: summarise versions and continue.
- If **any tool is missing or below minimum**: stop, inform the user with the install command, and wait for confirmation before continuing.

> **WSL note**: This project is under `/mnt/c/` (Windows NTFS mount). Tool execution is slower than on a native Linux path — this is expected and not an error.

Mark task `[Step 0]` as `completed`.

---

## Step 1 — Verify GitHub CLI Login

Mark task `[Step 1]` as `in_progress`.

Run `gh auth status` to check login state.

- If **not logged in**: run `gh auth login` and instruct the user to complete browser authentication, then re-verify with `gh auth status` before continuing.
- If **logged in**: confirm the authenticated user is `belliwu` and continue.

Mark task `[Step 1]` as `completed`.

## Step 2 — Configure Git Identity

Mark task `[Step 2]` as `in_progress`.

Run:
```
git config user.name "belliwu"
git config user.email "belliwu56@gmail.com"
```

Mark task `[Step 2]` as `completed`.

## Step 3 — Ensure Repo Exists

Mark task `[Step 3]` as `in_progress`.

Run `gh repo view belliwu/cloud_code_teasure_game 2>&1` to check.

- If repo **does not exist**: create it with:
  ```
  gh repo create cloud_code_teasure_game --public --description "Interactive Treasure Box Game - React + TypeScript + Vite"
  ```
- If repo **already exists**: skip creation and continue.

Mark task `[Step 3]` as `completed`.

## Step 4 — Initialize Git and Set Remote

Mark task `[Step 4]` as `in_progress`.

Check if `.git` exists. If not, run `git init`.

Check current remotes with `git remote -v`. Then:
- If no remote named `origin` exists: run `git remote add origin https://github.com/belliwu/cloud_code_teasure_game.git`
- If `origin` exists but points elsewhere: run `git remote set-url origin https://github.com/belliwu/cloud_code_teasure_game.git`

Mark task `[Step 4]` as `completed`.

## Step 5 — Push Source Code to main Branch

Mark task `[Step 5]` as `in_progress`.

Stage and commit all source files (exclude `build/`, `node_modules/`, `.vercel/`, `database.sqlite`):
```
git add .
git commit -m "chore: initial project setup for GitHub Pages deployment"
git branch -M main
git push -u origin main
```

If push is rejected due to divergent history, use `git push --force-with-lease origin main`.

Mark task `[Step 5]` as `completed`.

## Step 6 — Build with GitHub Pages Base URL

Mark task `[Step 6]` as `in_progress`.

GitHub Pages serves assets under `/cloud_code_teasure_game/`. Build with the correct base:
```
npx vite build --base=/cloud_code_teasure_game/
```

This overrides the default `base: '/'` so all assets load correctly on GitHub Pages.

Mark task `[Step 6]` as `completed`.

## Step 7 — Deploy build/ to gh-pages Branch

Mark task `[Step 7]` as `in_progress`.

Use the `gh-pages` package to push the `build/` folder to the `gh-pages` branch:
```
npx gh-pages -d build --branch gh-pages --dotfiles
```

Wait for the command to complete successfully.

Mark task `[Step 7]` as `completed`.

## Step 8 — Enable GitHub Pages (if not already enabled)

Mark task `[Step 8]` as `in_progress`.

Run:
```
gh api repos/belliwu/cloud_code_teasure_game/pages \
  --method POST \
  --field source[branch]=gh-pages \
  --field source[path]=/ 2>&1
```

If the response says "already enabled" or returns a 409 conflict, that is fine — pages are already configured. Continue.

Mark task `[Step 8]` as `completed`.

## Step 9 — Verify Deployment

Mark task `[Step 9]` as `in_progress`.

Run:
```
gh api repos/belliwu/cloud_code_teasure_game/pages 2>&1
```

Check the `html_url` field in the response. It should be `https://belliwu.github.io/cloud_code_teasure_game/`.

Also run:
```
gh repo view belliwu/cloud_code_teasure_game --web=false 2>&1
```

Confirm the repo is public and the gh-pages branch exists.

Mark task `[Step 9]` as `completed`.

## Step 10 — Create a GitHub Issue

Mark task `[Step 10]` as `in_progress`.

Create a tracking issue in the repo:
```
gh issue create \
  --repo belliwu/cloud_code_teasure_game \
  --title "Track: GitHub Pages deployment verification" \
  --body "## Deployment Checklist

- [ ] Repo created at https://github.com/belliwu/cloud_code_teasure_game
- [ ] Source code pushed to \`main\` branch
- [ ] Build deployed to \`gh-pages\` branch
- [ ] GitHub Pages enabled with source: \`gh-pages\` branch
- [ ] Live URL accessible: https://belliwu.github.io/cloud_code_teasure_game/

## Notes
- This is a **frontend-only** deployment (React + Vite + TypeScript)
- Login and score-saving features require the Express + SQLite backend, which is **not deployed** here
- Use **Continue as Guest** to play the game without a backend
- To run the full stack locally: \`npm install && npm run dev\`"
```

Mark task `[Step 10]` as `completed`.

## Step 11 — Report Result

Mark task `[Step 11]` as `in_progress`.

Show the user:

1. **Repo URL**: `https://github.com/belliwu/cloud_code_teasure_game`
2. **Live URL**: `https://belliwu.github.io/cloud_code_teasure_game/`
   _(Note: GitHub Pages can take 1–3 minutes to become active after first deployment)_
3. **Issue URL**: (from the output of Step 10)
4. A reminder that login/score features are frontend-only — the backend is not deployed

Mark task `[Step 11]` as `completed`.

---

## Verification Checklist (guide the user through these)

After deployment, help the user verify:

- [ ] **Repo accessible**: Visit `https://github.com/belliwu/cloud_code_teasure_game` — confirm it is public and shows source code on `main`
- [ ] **gh-pages branch exists**: Run `gh api repos/belliwu/cloud_code_teasure_game/branches/gh-pages` — should return branch info
- [ ] **Pages enabled**: Run `gh api repos/belliwu/cloud_code_teasure_game/pages` — `status` should be `built` or `building`
- [ ] **Live site loads**: Visit `https://belliwu.github.io/cloud_code_teasure_game/` — game UI should appear
- [ ] **Assets load correctly**: No 404 errors in browser DevTools console for CSS/JS/images/audio
- [ ] **Guest play works**: Click "Continue as Guest" and play a round

If any check fails, diagnose and fix before reporting success.

---

## Notes

- Build output directory: `build/`
- Framework: Vite + React + TypeScript
- Backend (Express + SQLite) is **NOT** deployed — login/score features will not work
- The `--base=/cloud_code_teasure_game/` flag is critical for correct asset paths on GitHub Pages
- `gh-pages` npm package is used via `npx` (no install needed)
- Press **Ctrl+T** at any time to see the live task progress list
