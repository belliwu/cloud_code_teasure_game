# Deploy to Vercel

Deploy this project (Interactive Treasure Box Game) to Vercel and return the live URL.

## Steps

1. Check if Vercel CLI is installed by running `vercel --version`. If not installed, run `npm install -g vercel` first.

2. Run `npm run build` to build the project into the `build/` folder.

3. Deploy to Vercel with `vercel --prod --yes` from the project root. Use `--yes` to skip interactive prompts.

4. After deployment completes, extract and display the production URL from the output.

5. Confirm the deployment succeeded and show the user:
   - The production URL (https://...)
   - Any notes about backend API endpoints (they are not included in this deployment — this is frontend-only)

## Notes

- Build output directory: `build/`
- Framework: Vite + React + TypeScript
- `vercel.json` is already configured with SPA rewrites
- Backend (Express + SQLite) is NOT deployed — login/score features will not work on Vercel
- If prompted to link to a project, answer `Y` and select or create a new project
