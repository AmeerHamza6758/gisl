const DEFAULT_META_PIXEL_ID = "1640692700241295";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID;

const enabledFlag = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED;

export const ANALYTICS_ENABLED =
  Boolean(META_PIXEL_ID) &&
  (enabledFlag === "true" || (enabledFlag !== "false" && process.env.NODE_ENV === "production"));

export const ANALYTICS_DEBUG = process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true";
