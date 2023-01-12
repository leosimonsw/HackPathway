# Usage Notes
LumenVoyage is designed for nightly tinkering. Here is how the CLI feels:

1. `npm run inspire` spins up a fresh mission with a mood, textures, and rituals. It reuses the inspiration deck so I stay within a theme.
2. `npm run log` is a placeholder command that simulates logging a late-night reflection and prints a summary. The entry string includes mission context and artifacts I was playing with.
3. The `journal/` folder is the offline ledger; I plan to add scripts that persisit JSON snapshots there when I switch to a real workflow.

The scripts intentionally lean on TypeScript and `ts-node` so I can treat this as a sandbox without building a full backend.
