import type { AnalyticsEventName, AnalyticsEvents } from "./catalog";
import { ANALYTICS_DEBUG, ANALYTICS_ENABLED } from "./config";
import { claimOnce, createEventId } from "./dedup";
import { metaPixel } from "./providers/meta-pixel";

export * from "./catalog";
export { ANALYTICS_ENABLED } from "./config";

interface TrackOptions {
  eventId?: string;
  once?: boolean;
}

function debug(...args: unknown[]) {
  if (ANALYTICS_DEBUG) console.info("[analytics]", ...args);
}

export function pageView(): void {
  if (typeof window === "undefined") return;
  debug("PageView", window.location.pathname, ANALYTICS_ENABLED ? "" : "(disabled)");
  if (ANALYTICS_ENABLED) metaPixel.pageView();
}

export function track<E extends AnalyticsEventName>(
  event: E,
  params: AnalyticsEvents[E],
  options: TrackOptions = {},
): void {
  if (typeof window === "undefined") return;

  const eventId = options.eventId ?? createEventId(event);
  if (options.once && options.eventId && !claimOnce(`${event}:${options.eventId}`)) {
    debug(event, "skipped (already sent)", eventId);
    return;
  }

  debug(event, params, { eventId, enabled: ANALYTICS_ENABLED });
  if (ANALYTICS_ENABLED) metaPixel.track(event, params, eventId);
}
