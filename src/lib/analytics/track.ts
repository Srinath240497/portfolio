import { lookupGeoLocation } from "./geoip";
import { anonymizeIp, getClientIp } from "./ip";
import { appendAnalyticsLog } from "./logger";
import type { AnalyticsEventType, AnalyticsLogEntry } from "./types";

/**
 * Record a visitor event server-side: resolve IP, geo, and append to the log file.
 * Errors are swallowed so analytics never affect page rendering or downloads.
 */
export async function trackEvent(
  eventType: AnalyticsEventType,
  headers: Headers,
): Promise<void> {
  try {
    const rawIp = getClientIp(headers);
    const ip = anonymizeIp(rawIp);
    const userAgent = headers.get("user-agent") ?? "unknown";

    const location = await lookupGeoLocation(rawIp);

    const entry: AnalyticsLogEntry = {
      timestamp: new Date().toISOString(),
      eventType,
      ip,
      location,
      userAgent,
    };

    await appendAnalyticsLog(entry);
  } catch (error) {
    console.error("[analytics] Failed to record event:", eventType, error);
  }
}
