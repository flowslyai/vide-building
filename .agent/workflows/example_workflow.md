---
description: An example workflow to show how workflows operate.
---
# Example Workflow

Workflows are well-defined steps on how to achieve a particular thing.

1. You can run typical commands like creating a new file:
   `echo "Hello World" > hello.txt`
// turbo
2. By adding `// turbo` above a step, the agent will auto-run the command if it involves `run_command` without waiting for user approval.

Alternatively, you can add `// turbo-all` anywhere in the file to auto-run every step that involves a command.
