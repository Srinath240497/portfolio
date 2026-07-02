import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { ANALYTICS_LOG_FILE } from "./config";
import type { AnalyticsLogEntry } from "./types";

/** Ensure logs/ exists, then append one JSON line per event. */
export async function appendAnalyticsLog(entry: AnalyticsLogEntry): Promise<void> {
  const logDir = path.dirname(ANALYTICS_LOG_FILE);
  console.log("logDir", logDir);
  await mkdir(logDir, { recursive: true });
  console.log("ANALYTICS_LOG_FILE", ANALYTICS_LOG_FILE);
  await appendFile(ANALYTICS_LOG_FILE, `${JSON.stringify(entry)}\n`, "utf8");
  console.log("entry", entry);
}
