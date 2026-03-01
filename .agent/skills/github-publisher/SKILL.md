---
name: GitHub Publisher
description: A skill that allows the agent to initialize a git repository, commit changes, and publish the current codebase to GitHub using the GitHub CLI.
---
# GitHub Publisher Skill

When the user asks to push or commit the current codebase to GitHub, follow these steps:

1. **Verify `gh` CLI Installation**: Run `gh --version`.
    - If it is not installed (e.g., `command not found`), install it using Homebrew: run `brew install gh`.
    - *Note:* Do not proceed until `gh` is successfully installed.

2. **Verify Authentication**: Run `gh auth status`.
    - If you are not logged into GitHub, you cannot proceed automatically because authentication requires an interactive browser login.
    - **Crucial:** If not logged in, stop your task and use `notify_user` to instruct the user to run `gh auth login` in their terminal and complete the web flow. Tell them to request you continue once they are logged in.

3. **Verify Git Initialization**: Check if the current directory is a git repository by running `git rev-parse --is-inside-work-tree`.
    - If it returns an error (meaning it's not a repo), initialize it: 
      - `git init`
      - `git add .`
      - `git commit -m "Initial commit"`

4. **Create GitHub Repository and Push**: 
    - If there is no remote repository linked (check with `git remote -v`), use the `gh` CLI to create a new remote repository and push the code:
      - Command: `gh repo create <repo-name> --public --source=. --remote=origin --push`
      - *Note:* Replace `<repo-name>` with the name of the current directory, or a name provided by the user. If they want a private repo, use `--private` instead of `--public`.

5. **Commit and Push to Existing Repository**: 
    - If the repository is already initialized and linked to a remote (check with `git remote -v`), simply run:
      - `git status` (to see the changes)
      - `git add .` (or specific files)
      - `git commit -m "<descriptive message based on the changes>"`
      - `git push`

6. **Report Back**:
    - Provide the user with the URL to their new (or updated) GitHub repository.
