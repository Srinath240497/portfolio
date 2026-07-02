/** Supported analytics event types. */
export type AnalyticsEventType = "page_view" | "resume_download";

export interface GeoLocation {
  city: string;
  region: string;
  country: string;
}

/** One line in logs/analytics.jsonl */
export interface AnalyticsLogEntry {
  timestamp: string;
  eventType: AnalyticsEventType;
  ip: string;
  location: GeoLocation;
  userAgent: string;
}
