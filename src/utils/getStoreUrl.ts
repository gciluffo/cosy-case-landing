export const APP_STORE_URL =
  "https://apps.apple.com/app/apple-store/id6747253733";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.gciluffo.cosycase";

export function getStoreUrl(): string {
  if (typeof navigator === "undefined") return APP_STORE_URL;
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  if (/iphone|ipad|ipod/i.test(ua)) return APP_STORE_URL;
  // Desktop: default to App Store (most common for this type of app)
  return APP_STORE_URL;
}

// UTM-tagged CTA links for install attribution. Canonical APP_STORE_URL /
// PLAY_STORE_URL above stay untagged for structured data.
export function withStoreTracking(url: string, content: string): string {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}utm_source=cosycases.com&utm_medium=website&utm_campaign=app_download&utm_content=${content}`;
}

export function getTrackedStoreUrl(content: string): string {
  return withStoreTracking(getStoreUrl(), content);
}
