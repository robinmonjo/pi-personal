import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { getAgentDir } from "@earendil-works/pi-coding-agent";

const SETTINGS_DIRECTORY = "personal-pi";


export function createSettings<T>(
  key: string,
  path = join(getAgentDir(), SETTINGS_DIRECTORY, `${key}.json`),
) {
  return {
    load(): T | undefined {
      try {
        return JSON.parse(readFileSync(path, "utf8")) as T;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
        throw error;
      }
    },
    save(value: T): void {
      const json = JSON.stringify(value, null, 2);
      if (json === undefined) throw new Error("Settings must be JSON serializable");
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, `${json}\n`, { mode: 0o600 });
    },
  };
}
