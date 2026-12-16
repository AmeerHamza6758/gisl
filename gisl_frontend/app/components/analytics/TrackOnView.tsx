"use client";

import { useEffect } from "react";
import { track, type AnalyticsEventName, type AnalyticsEvents } from "@/lib/analytics";

type TrackOnViewProps = {
  [E in AnalyticsEventName]: { event: E; params: AnalyticsEvents[E] };
}[AnalyticsEventName];

export default function TrackOnView({ event, params }: TrackOnViewProps) {
  const key = JSON.stringify(params);

  useEffect(() => {
    track(event, JSON.parse(key));
  }, [event, key]);

  return null;
}
