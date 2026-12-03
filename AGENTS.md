# Maintaining this Pi package

- This repository holds portable personal resources, never live ~/.pi state or secrets.
- Read the installed Pi extension/package docs before changing lifecycle or provider hooks. Verify against actual host types; do not assume events from other versions exist.
- Keep extensions small, independent, and explicitly listed in package.json. No runtime dependency unless necessary; Pi supplies its own packages.
- Guard raw terminal output with ctx.mode === "tui", not ctx.hasUI (RPC also has UI).
- Fast mode is opt-in, defaults off, persists the last explicit toggle in the Pi user directory, is provider/API-scoped, and requests rather than guarantees priority. Preserve unrelated request fields. Do not silently add paid requests or automatic fallback.
- Keep verification proportional: typecheck and manually smoke-test these small extensions in Pi; avoid elaborate host mocks. Add automated tests if substantial standalone logic warrants them. Run npm run check before finishing.
- Never copy authentication, transcripts, live settings, or provider request logs into this repository.
- Document behavior/cost caveats and user-visible changes. Do not change global Pi configuration unless requested.
