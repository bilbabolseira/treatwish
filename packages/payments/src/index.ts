import type { PaymentsMode } from "@treatwish/core";
import { SandboxProvider } from "./sandbox";
import { PaymentsNotConfiguredError, type PaymentProvider } from "./types";

export * from "./types";
export * from "./sandbox";

/**
 * Real processors under evaluation. Each gets an adapter implementing PaymentProvider
 * once its contract and API documentation are available.
 */
export const CANDIDATE_PROCESSORS = ["cashflows", "dna", "acquired"] as const;

export function createProvider(mode: PaymentsMode, processor: string | undefined): PaymentProvider {
  if (mode === "sandbox") return new SandboxProvider();
  throw new PaymentsNotConfiguredError(
    processor
      ? `No adapter for "${processor}" yet. Live payments stay off until the processor is approved and its adapter is built.`
      : "PAYMENTS_PROCESSOR is not set.",
  );
}
