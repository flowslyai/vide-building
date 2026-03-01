---
name: Doppler Secrets
description: A skill to manage, retrieve, and sync secrets using Doppler for the current project.
---
# Doppler Secrets Skill

When the user asks to manage, pull, or use secrets with Doppler, apply the following methodologies:

### 1. Local Development
*   **Running the App:** When starting local development servers or running scripts that require environment variables, wrap the command with the Doppler CLI. 
    *   *Example:* Use `doppler run -- npm run dev` instead of just `npm run dev`.
*   **Downloading Secrets (if required locally):** If a local `.env` file is explicitly requested for context or tooling that cannot use `doppler run`, generate it using `doppler secrets download --no-file --format env > .env`. **Crucially, ensure `.env` is in the `.gitignore`.**

### 2. Vercel Integration Syncing
*   Doppler serves as the Single Source of Truth for credentials. 
*   If the user asks to deploy to Vercel or mentions Vercel along with credentials, remind the user or check that the Vercel integration is established in the Doppler dashboard (`Project -> Integrations -> Add Integration -> Vercel`). This ensures Vercel automatically has the latest secrets on every build without needing to manually copy them over.

### 3. Setup Commands
If the user asks to wire up a new project to Doppler:
1.  Run `doppler setup` to link the current directory to the correct Doppler project and environment (e.g., `dev`, `stg`, `prd`).
2.  If the user needs to create a new project in Doppler from the CLI: `doppler projects create [name]`.

## Prerequisites
*   Doppler CLI must be installed on the user's machine (e.g., `brew install dopplerhq/cli/doppler`).
*   The user must be logged in (`doppler login`).
