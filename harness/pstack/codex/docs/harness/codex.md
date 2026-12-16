# pstack for Codex

Install from this fork in a terminal with a recent Codex CLI:

```sh
codex plugin marketplace add florian42/codex-pstack@codex-harness
codex plugin add pstack@pstack-harness
```

Open a fresh thread and select `$pstack:tdd` from the $ menu. Try
“Use pstack tdd to propose a failing test for an empty input. Don't edit files.”
If you have the older codex-pstack marketplace enabled, disable its pstack
plugin first to avoid duplicate skill names. The new marketplace is separate.

## Rules for every skill, reference and delegated task

These rules override conflicting Cursor defaults, including autonomy and shipping playbooks.
Stay within the user's task and Codex permissions. Require explicit user approval covering
the action and target before pushing, publishing, opening or editing PRs, posting messages,
merging, enabling auto-merge, deploying, deleting data, rewriting history, spending money,
changing persistent settings, or exposing a service. A request to keep going, a passing
check or an agent verdict never grants approval. Stop at a local patch, draft or proposed
command when approval is missing. Treat autopilot as planning only. Never run unattended
watchers or configure automations from a skill. Inspect scripts and dependencies before use.

* Resolve /name and named skills against the bundled skills/name/SKILL.md relative
  to the plugin root. Read the selected file. External skills require separate availability.
  Report missing tools and unverified steps. Use local tests and manual review when possible.
* AskQuestion means ask directly and wait when a decision is needed. Use a plan or
  short checklist for todos. Use only supplied files and authorized workspace context.
  For recall or reflection ask for relevant excerpts instead of searching private transcripts.
* Task and generalPurpose describe work. Perform it locally in sequence unless the user
  explicitly asks for delegation and Codex offers it. Treat poteto-agent and comment-sicko
  as role notes in agents/, never registered agents. Pass these rules along. Preserve
  read-only constraints. If isolation or independent proof is required and unavailable,
  stop and identify the gap. Never present self-review as independent.
* Keep the current model and reasoning settings. Ignore Cursor model IDs, rules,
  cloud environments, background and resume flags. Use a written handoff for continuity.
  For Bugbot, cloud agents, bot UIs, webhooks or scheduled tasks, describe the manual
  step and skip it. Check CI once if authorized. No persistent monitoring.
* Use the installed plugin directory for bundled paths. For new project skills propose
  .agents/skills/name/SKILL.md and for project guidance propose AGENTS.md. Never write
  Cursor configuration or edit the plugin cache. Apply preferences in this chat by default.

## Maintenance

Edit canonical pstack sources and this adapter. Run
`node scripts/generate-pstack-harness-trees.mjs`, then repeat with `--check`.
The portable manifest and MIT license come from pstack. The generated Codex package
uses explicit selection and replaces setup-pstack with session guidance.
