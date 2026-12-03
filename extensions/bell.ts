import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const BEL = "\x07";

export default function bell(pi: ExtensionAPI) {
  pi.on("agent_settled", (event, ctx) => {
    // RPC has hasUI=true too; never write terminal bytes into its JSON stream.
    if (ctx.mode === "tui" && !event.aborted) {
      process.stdout.write(BEL);
    }
  });
}
