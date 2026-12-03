import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";
import { createSettings } from "../lib/settings.ts";

const USAGE = "Usage: /fast [on|off|status]";

interface Settings {
  enabled: boolean;
}

function supportsPriority(model: ExtensionContext["model"]): boolean {
  return (
    (model?.provider === "openai" &&
      (model.api === "openai-responses" || model.api === "openai-completions")) ||
    (model?.provider === "openai-codex" && model.api === "openai-codex-responses")
  );
}

export default function fast(pi: ExtensionAPI) {
  const settings = createSettings<Settings>("fast");
  let enabled = false;

  function updateStatus(ctx: ExtensionContext) {
    if (!ctx.hasUI) return;
    ctx.ui.setStatus(
      "personal-pi:fast",
      enabled && supportsPriority(ctx.model)
        ? ctx.ui.theme.fg("success", "⚡Fast")
        : undefined,
    );
  }

  function describe(ctx: ExtensionContext): string {
    if (!enabled) return "Fast mode disabled; provider defaults are unchanged.";
    if (!supportsPriority(ctx.model)) {
      return "Fast mode enabled but inactive for this provider/API; applies when you select OpenAI or OpenAI Codex.";
    }
    return "Fast mode enabled: requesting priority processing. Availability and pricing/allowance depend on OpenAI.";
  }

  pi.registerCommand("fast", {
    description: `Toggle OpenAI priority processing. ${USAGE}`,
    getArgumentCompletions: (prefix) => {
      const items = ["on", "off", "status"]
        .filter((value) => value.startsWith(prefix))
        .map((value) => ({ value, label: value }));
      return items.length ? items : null;
    },
    handler: async (args, ctx) => {
      const action = args.trim().toLowerCase();
      if (!["", "on", "off", "status"].includes(action)) {
        if (ctx.hasUI) ctx.ui.notify(USAGE, "warning");
        return;
      }
      if (action !== "status") {
        const next = action === "" ? !enabled : action === "on";
        try {
          settings.save({ enabled: next });
        } catch {
          if (ctx.hasUI) ctx.ui.notify("Could not save fast-mode preference; toggle unchanged.", "error");
          return;
        }
        enabled = next;
      }
      updateStatus(ctx);
      if (ctx.hasUI) ctx.ui.notify(describe(ctx), "info");
    },
  });

  pi.on("session_start", (_event, ctx) => {
    enabled = false;
    try {
      enabled = settings.load()?.enabled === true;
    } catch {
      if (ctx.hasUI) {
        ctx.ui.notify("Could not read fast-mode preference; defaulting to off.", "warning");
      }
    }
    updateStatus(ctx);
  });
  pi.on("model_select", (_event, ctx) => updateStatus(ctx));

  pi.on("before_provider_request", (event, ctx) => {
    if (!enabled || !supportsPriority(ctx.model)) return;
    if (event.payload === null || typeof event.payload !== "object" || Array.isArray(event.payload)) return;
    // Preserve all unrelated fields and do not mutate other extensions' payloads.
    return { ...event.payload, service_tier: "priority" };
  });
}
