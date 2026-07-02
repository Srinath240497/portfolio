import { trackEvent } from "@/lib/analytics/track";
import type { AnalyticsEventType } from "@/lib/analytics/types";
import { NextResponse } from "next/server";

const ALLOWED_EVENTS = new Set<AnalyticsEventType>([
  "page_view",
  "resume_download",
]);

export async function POST(request: Request) {
  let eventType: AnalyticsEventType;

  try {
    const body = (await request.json()) as { event?: string };
    if (!body.event || !ALLOWED_EVENTS.has(body.event as AnalyticsEventType)) {
      return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
    }
    eventType = body.event as AnalyticsEventType;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Fire-and-forget: respond immediately; logging runs without blocking the client.
  void trackEvent(eventType, request.headers);

  return NextResponse.json({ ok: true });
}
