import { META_PIXEL_ID } from "../config";

export const META_PIXEL_BASE_SCRIPT = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState = true;
fbq('init', '${META_PIXEL_ID}');
`;

export const META_PIXEL_NOSCRIPT_SRC = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`;

const pending: unknown[][] = [];
let flushTimer: ReturnType<typeof setInterval> | undefined;
const FLUSH_INTERVAL_MS = 100;
const FLUSH_GIVE_UP_MS = 15_000;
const MAX_PENDING = 50;

function flush(): boolean {
  if (typeof window.fbq !== "function") return false;
  while (pending.length) window.fbq(...pending.shift()!);
  return true;
}

function fbq(...args: unknown[]): void {
  if (typeof window === "undefined") return;
  if (pending.length >= MAX_PENDING) pending.shift();
  pending.push(args);
  if (flush() || flushTimer) return;

  const startedAt = Date.now();
  flushTimer = setInterval(() => {
    if (flush() || Date.now() - startedAt > FLUSH_GIVE_UP_MS) {
      clearInterval(flushTimer);
      flushTimer = undefined;
    }
  }, FLUSH_INTERVAL_MS);
}

export const metaPixel = {
  pageView(): void {
    fbq("trackSingle", META_PIXEL_ID, "PageView");
  },
  track(event: string, params: object, eventId: string): void {
    fbq("trackSingle", META_PIXEL_ID, event, params, { eventID: eventId });
  },
};
