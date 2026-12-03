# Personal Pi

Personal Pi extensions. Requires Pi 1.6+.

## Install

From GitHub:

```sh
pi install git:github.com/robinmonjo/pi-personal
```

Or from a local checkout:

```sh
pi install "$PWD"
```

Run `/reload` in Pi after installing or editing. Use `pi config` to disable individual extensions. Remove old copies to avoid loading them twice.

## Extensions

- **Bell** — rings the terminal bell when the agent finishes, except on abort. TUI only; requires terminal bell support.
- **Fast** — `/fast` toggles OpenAI priority processing. Also supports `/fast on`, `/fast off`, and `/fast status`. Shows **⚡Fast** only when enabled for a supported OpenAI or Codex provider/API.

Fast mode remembers your last choice across sessions in `getAgentDir()/personal-pi/fast.json` (normally `~/.pi/agent/personal-pi/fast.json`). Defaults to off. Other providers are unaffected. Priority is requested, not guaranteed, and may cost more or use more allowance; unsupported requests may fail.

## Development

```sh
npm ci --ignore-scripts
npm run check
```

No build step. Typecheck, then smoke-test changes in Pi after `/reload`.

Shared JSON settings helpers live in `lib/settings.ts`. Declare new extension entry points explicitly in `package.json`. Keep credentials, live Pi settings, and session history out of this repository.
