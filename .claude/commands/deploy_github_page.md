# Deploy to GitHub Pages

Deploy the Interactive Treasure Box Game to GitHub Pages for account **belliwu** (email: belliwu56@gmail.com).

- **Target repo**: `belliwu/cloud_code_teasure_game`
- **Live URL**: `https://belliwu.github.io/cloud_code_teasure_game/`
- **Deploy branch**: `gh-pages`

---

## Step 1 — Verify GitHub CLI Login

Run `gh auth status` to check login state.

- If **not logged in**: run `gh auth login` and instruct the user to complete browser authentication, then re-verify with `gh auth status` before continuing.
- If **logged in**: confirm the authenticated user is `belliwu` and continue.

## Step 2 — Configure Git Identity

Run:
```
git config user.name "belliwu"
git config user.email "belliwu56@gmail.com"
```

## Step 3 — Ensure Repo Exists

Run `gh repo view belliwu/cloud_code_teasure_game 2>&1` to check.

- If repo **does not exist**: create it with:
  ```
  gh repo create cloud_code_teasure_game --public --description "Interactive Treasure Box Game - React + TypeScript + Vite"
  ```
- If repo **already exists**: skip creation and continue.

## Step 4 — Initialize Git and Set Remote

Check if `.git` exists. If not, run `git init`.

Check current remotes with `git remote -v`. Then:
- If no remote named `origin` exists: run `git remote add origin https://github.com/belliwu/cloud_code_teasure_game.git`
- If `origin` exists but points elsewhere: run `git remote set-url origin https://github.com/belliwu/cloud_code_teasure_game.git`

## Step 5 — Push Source Code to main Branch

Stage and commit all source files (exclude `build/`, `node_modules/`, `.vercel/`, `database.sqlite`):
```
git add .
git commit -m "chore: initial project setup for GitHub Pages deployment"
git branch -M main
git push -u origin main
```

If push is rejected due to divergent history, use `git push --force-with-lease origin main`.

## Step 6 — Build with GitHub Pages Base URL

GitHub Pages serves assets under `/cloud_code_teasure_game/`. Build with the correct base:
```
npx vite build --base=/cloud_code_teasure_game/
```

This overrides the default `base: '/'` so all assets load correctly on GitHub Pages.

## Step 7 — Deploy build/ to gh-pages Branch

Use the `gh-pages` package to push the `build/` folder to the `gh-pages` branch:
```
npx gh-pages -d build --branch gh-pages --dotfiles
```

Wait for the command to complete successfully.

## Step 8 — Enable GitHub Pages (if not already enabled)

Run:
```
gh api repos/belliwu/cloud_code_teasure_game/pages \
  --method POST \
  --field source[branch]=gh-pages \
  --field source[path]=/ 2>&1
```

If the response says "already enabled" or returns a 409 conflict, that is fine — pages are already configured. Continue.

## Step 9 — Verify Deployment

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

## Step 10 — Create a GitHub Issue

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

## Step 11 — Report Result

Show the user:

1. **Repo URL**: `https://github.com/belliwu/cloud_code_teasure_game`
2. **Live URL**: `https://belliwu.github.io/cloud_code_teasure_game/`
   _(Note: GitHub Pages can take 1–3 minutes to become active after first deployment)_
3. **Issue URL**: (from the output of Step 10)
4. A reminder that login/score features are frontend-only — the backend is not deployed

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
