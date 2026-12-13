# CWR-JSON integration prompts

Prompts for coding agents (Claude Code, Cursor, Codex, ...) that build CWR-JSON support directly into a system that
stores musical works. The agent reads the live [CWR-JSON specification](https://cwr-json.readme.io/docs/overview),
analyses the system it runs in, asks the questions only a person can answer, and then builds, tests and documents
the code. Neither prompt depends on a language or framework.

Both prompts are also published, ready to copy, on the
[AI Coding Prompt for CWR-JSON](https://cwr-json.readme.io/docs/ai-coding-prompt) page of the specification.

| Prompt | Builds | Status |
| --- | --- | --- |
| [native-exporter-prompt.md](native-exporter-prompt.md) | An exporter that writes the system's works as CWR-JSON | Iteration 2, tested on one system |
| [native-importer-prompt.md](native-importer-prompt.md) | An importer that reads CWR-JSON files into the system | Iteration 1, not yet tested end to end |

## How to use

1. Open the prompt and copy everything between `PROMPT START` and `PROMPT END`. An agent that can fetch URLs can
   also be given the raw file, e.g.
   `https://raw.githubusercontent.com/ALVDIGITAL/cwr-json-parser/main/prompts/native-importer-prompt.md`.
2. Optionally fill in the "Decisions already made" block at the top of the prompt.
3. Run it in a coding agent inside the repository of your system. Use a development copy of your data; the prompt
   tells the agent not to write to shared or production databases.

## Upgrades

Both prompts write a manifest that pins the CWR-JSON schema they were built against. Run the same prompt again on a
system that already has the exporter or importer, and it switches to upgrade mode: it compares the live
specification with the manifest, classifies the change and updates only what the change requires.

## Feedback

Each prompt ends with a report that includes feedback on the prompt itself. Please open an issue in this repository
with that feedback, so the next version of the prompt can include it.
