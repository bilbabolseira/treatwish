/**
 * prelaunch: calls to action collect waiting-list sign-ups, nothing can be bought.
 * open: membership can be bought (requires payments approved for live use).
 */
export type SiteMode = "prelaunch" | "open";

export function parseSiteMode(value: string | undefined): SiteMode {
  return value === "open" ? "open" : "prelaunch";
}
