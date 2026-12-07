import "server-only";
import { EMPTY_MEMBERSHIP, type Membership, type Pence } from "@treatwish/core";

export interface Member {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nation: string;
  marketing: boolean;
  passwordHash: string;
  createdAt: string;
  membership: Membership;
  termsVersion: string | null;
}

export interface Invoice {
  reference: string;
  memberId: string;
  date: string;
  amountPence: Pence;
  status: "paid" | "failed";
  description: string;
}

type NewMember = Omit<Member, "id" | "createdAt" | "membership" | "termsVersion">;
type MemberPatch = Partial<Pick<Member, "membership" | "termsVersion" | "marketing">>;

/** Persistence for members, memberships and payments. Phase B adds a Supabase (Postgres) implementation. */
export interface Store {
  createMember(m: NewMember): Promise<Member>;
  getMember(id: string): Promise<Member | null>;
  findMemberByEmail(email: string): Promise<Member | null>;
  findMemberBySubscription(subscriptionId: string): Promise<Member | null>;
  updateMember(id: string, patch: MemberPatch): Promise<Member>;
  addInvoice(i: Invoice): Promise<void>;
  listInvoices(memberId: string): Promise<Invoice[]>;
  /** Records a processor event reference; false if it was already processed (webhooks can repeat). */
  markEventProcessed(reference: string): Promise<boolean>;
}

export class EmailTakenError extends Error {}

class MemoryStore implements Store {
  private members = new Map<string, Member>();
  private invoices: Invoice[] = [];
  private events = new Set<string>();

  async createMember(m: NewMember) {
    if (await this.findMemberByEmail(m.email)) throw new EmailTakenError();
    const member: Member = { ...m, id: crypto.randomUUID(), createdAt: new Date().toISOString(), membership: { ...EMPTY_MEMBERSHIP }, termsVersion: null };
    this.members.set(member.id, member);
    return member;
  }
  async getMember(id: string) {
    return this.members.get(id) ?? null;
  }
  async findMemberByEmail(email: string) {
    for (const m of this.members.values()) if (m.email === email) return m;
    return null;
  }
  async findMemberBySubscription(subscriptionId: string) {
    for (const m of this.members.values()) if (m.membership.providerSubscriptionId === subscriptionId) return m;
    return null;
  }
  async updateMember(id: string, patch: MemberPatch) {
    const m = this.members.get(id);
    if (!m) throw new Error("NOT_FOUND");
    const next = { ...m, ...patch };
    this.members.set(id, next);
    return next;
  }
  async addInvoice(i: Invoice) {
    this.invoices.push(i);
  }
  async listInvoices(memberId: string) {
    return this.invoices.filter((i) => i.memberId === memberId).sort((a, b) => b.date.localeCompare(a.date));
  }
  async markEventProcessed(reference: string) {
    if (this.events.has(reference)) return false;
    this.events.add(reference);
    return true;
  }
}

const g = globalThis as unknown as { __twStore?: Store };

export function getStore(): Store {
  const kind = process.env.DATA_STORE ?? "memory";
  if (kind !== "memory") throw new Error(`DATA_STORE "${kind}" is not implemented yet (Phase B: Supabase).`);
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_MEMORY_STORE !== "1") {
    throw new Error("The in-memory store loses data on restart and is refused in production. Configure a database (Phase B).");
  }
  return (g.__twStore ??= new MemoryStore());
}
