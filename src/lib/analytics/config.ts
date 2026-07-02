import path from "path";

/** Append-only JSONL log file on the server filesystem. */
export const ANALYTICS_LOG_FILE = path.join(
  process.cwd(),
  "logs",
  "analytics.jsonl",
);

/**
 * When true, IPv4 last octet is zeroed and IPv6 is truncated before logging.
 * Set ANALYTICS_ANONYMIZE_IP=false in .env to store raw IPs on a private server.
 */
export const ANONYMIZE_IP =
  process.env.ANALYTICS_ANONYMIZE_IP !== "false";

/** Geo lookup timeout so a slow API never blocks the site for long. */
export const GEO_LOOKUP_TIMEOUT_MS = 3_000;
