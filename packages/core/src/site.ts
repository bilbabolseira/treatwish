/**
 * Runtime switches. Everything defaults to the safe setting.
 * - payments "sandbox": the full join/subscribe/cancel flow works against a fake processor; nobody is charged.
 * - payments "live": only honoured when PAYMENTS_LIVE_APPROVED=true and a real processor adapter is configured.
 * - draws: prize draws stay closed until legal approval.
 * - partner brands: retailer names from the benefits supplier are only shown once the supplier contract is signed.
 */
export type PaymentsMode = "sandbox" | "live";

export interface SiteFlags {
  paymentsMode: PaymentsMode;
  drawsEnabled: boolean;
  showPartnerBrands: boolean;
}

export function parseFlags(env: Record<string, string | undefined>): SiteFlags {
  const wantsLive = env.PAYMENTS_MODE === "live";
  const approved = env.PAYMENTS_LIVE_APPROVED === "true";
  return {
    paymentsMode: wantsLive && approved ? "live" : "sandbox",
    drawsEnabled: env.DRAWS_ENABLED === "true" && env.DRAWS_LEGAL_APPROVED === "true",
    showPartnerBrands: env.SHOW_PARTNER_BRANDS === "true" && env.SUPPLIER_CONTRACT_SIGNED === "true",
  };
}
