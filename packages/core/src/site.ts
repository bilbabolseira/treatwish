/**
 * Runtime switches. Everything defaults to the safe setting.
 * - payments "sandbox": the full join/subscribe/cancel flow works against a fake processor; nobody is charged.
 * - payments "live": only honoured when PAYMENTS_LIVE_APPROVED=true and a real processor adapter is configured.
 * - draws: prize draws stay closed until legal approval.
 */
export type PaymentsMode = "sandbox" | "live";

export interface SiteFlags {
  paymentsMode: PaymentsMode;
  drawsEnabled: boolean;
}

export function parseFlags(env: Record<string, string | undefined>): SiteFlags {
  const wantsLive = env.PAYMENTS_MODE === "live";
  const approved = env.PAYMENTS_LIVE_APPROVED === "true";
  return {
    paymentsMode: wantsLive && approved ? "live" : "sandbox",
    drawsEnabled: env.DRAWS_ENABLED === "true" && env.DRAWS_LEGAL_APPROVED === "true",
  };
}
