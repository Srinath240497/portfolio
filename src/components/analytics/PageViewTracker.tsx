import { trackEvent } from "@/lib/analytics/track";
import { headers } from "next/headers";

/**
 * Server component: records one page_view per document render.
 * Tracking is non-blocking so geo lookup never delays the HTML response.
 */
export async function PageViewTracker() {
  const headersList = await headers();
  void trackEvent("page_view", headersList);

  return null;
}
