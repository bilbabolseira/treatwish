import type { WaitlistEntry } from "@treatwish/core";
import { WAITLIST_CONSENT_VERSION } from "@treatwish/core";

export interface StoredWaitlistEntry extends WaitlistEntry {
  consentVersion: string;
  createdAt: string;
}

/** Storage for waiting-list sign-ups. Phase B adds a Supabase implementation. */
export interface WaitlistStore {
  /** Returns "created", or "exists" when the email is already on the list. */
  add(entry: WaitlistEntry): Promise<"created" | "exists">;
}

/** Local development only: keeps sign-ups in server memory, lost on restart. */
class MemoryWaitlistStore implements WaitlistStore {
  private entries = new Map<string, StoredWaitlistEntry>();
  async add(entry: WaitlistEntry) {
    if (this.entries.has(entry.email)) return "exists" as const;
    this.entries.set(entry.email, { ...entry, consentVersion: WAITLIST_CONSENT_VERSION, createdAt: new Date().toISOString() });
    return "created" as const;
  }
  get size() {
    return this.entries.size;
  }
}

const globalForStore = globalThis as unknown as { __twWaitlist?: WaitlistStore };

/**
 * Returns the configured store, or null when none is configured.
 * The memory store is refused in production so sign-ups are never silently lost.
 */
export function getWaitlistStore(): WaitlistStore | null {
  const kind = process.env.WAITLIST_STORE ?? "memory";
  if (kind === "memory") {
    if (process.env.NODE_ENV === "production" && process.env.ALLOW_MEMORY_STORE !== "1") return null;
    return (globalForStore.__twWaitlist ??= new MemoryWaitlistStore());
  }
  return null;
}
