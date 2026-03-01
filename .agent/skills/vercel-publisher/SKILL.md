---
name: Vercel Publisher
description: A skill that allows the agent to deploy the current project to Vercel.
---
# Vercel Publisher Skill

When the user asks you to deploy or publish the current project to Vercel, follow these steps:

1. **Verify the Directory:** Ensure you are in the root directory of the project (where the `package.json` and `vite.config.js` or `next.config.js` live).
2. **Review Doppler Integration:** If the project uses Doppler for secrets, verify the Doppler to Vercel integration is configured (`doppler setup` and `doppler integrations` check). Vercel requires environment variables at build-time if the project depends on them.
3. **Build the Project:** Run `npm run build` or `npm run build` wrapped with doppler (`doppler run -- npm run build`) to ensure the project compiles without errors before attempting to push.
4. **Deploy:** Use the `run_command` tool to execute `npx vercel --prod --yes` (or `vercel --prod --yes` if the global cli is used) in the project directory to deploy to production. For preview deployments, use `npx vercel --yes`.
5. **Report Back:** Once the command finishes, read the terminal output and provide the user with the generated Production URL. 

## Requirements
- Vercel CLI authenticated locally (`npx vercel login`).
- If this is a brand new project on Vercel, `npx vercel --yes` may need to be run first to link the project.
