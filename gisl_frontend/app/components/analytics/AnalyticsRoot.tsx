import { Suspense } from "react";
import Script from "next/script";
import { ANALYTICS_ENABLED } from "@/lib/analytics/config";
import {
  META_PIXEL_BASE_SCRIPT,
  META_PIXEL_NOSCRIPT_SRC,
} from "@/lib/analytics/providers/meta-pixel";
import RouteChangeTracker from "./RouteChangeTracker";
import ContactClickTracker from "./ContactClickTracker";

export default function AnalyticsRoot() {
  return (
    <>
      {ANALYTICS_ENABLED && (
        <>
          <Script
            id="meta-pixel-base"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: META_PIXEL_BASE_SCRIPT }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={META_PIXEL_NOSCRIPT_SRC}
              alt=""
            />
          </noscript>
        </>
      )}
      <Suspense fallback={null}>
        <RouteChangeTracker />
      </Suspense>
      <ContactClickTracker />
    </>
  );
}
