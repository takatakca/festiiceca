export const SITE_ORIGIN = "https://festiice.ca";

export function siteUrl(path = "/"): string {
  return new URL(path, SITE_ORIGIN).toString();
}
