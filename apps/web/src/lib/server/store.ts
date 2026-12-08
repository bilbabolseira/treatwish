import "server-only";
import { EMPTY_MEMBERSHIP, type Membership, type Pence } from "@treatwish/core";

export interface Member {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nation: string;
  phone: string;
  /** Separate opt-ins, each recorded with the time given (UK GDPR / PECR). */
  marketingEmail: boolean;
  marketingSms: boolean;
  marketingConsentAt: string | null;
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

export interface TicketOrder {
  id: string;
  memberId: string;
  drawSlug: string;
  quantity: number;
  amountPence: Pence;
  status: "pending" | "paid" | "failed";
  createdAt: string;
  paidAt?: string;
  paymentReference?: string;
}

/** One row per entry. Ticket numbers are sequential per draw and never reused (audit trail). */
export interface Entry {
  drawSlug: string;
  ticketNumber: number;
  memberId: string | null;
  orderId: string | null;
  /** paid: bought; free: free entry online; postal: free entry by post; plan: included in a membership. */
  source: "paid" | "free" | "postal" | "plan";
  createdAt: string;
}

type NewMember = Omit<Member, "id" | "createdAt" | "membership" | "termsVersion">;
type MemberPatch = Partial<Pick<Member, "membership" | "termsVersion" | "marketingEmail" | "marketingSms">>;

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
  createOrder(o: Omit<TicketOrder, "id" | "createdAt" | "status">): Promise<TicketOrder>;
  getOrder(id: string): Promise<TicketOrder | null>;
  /** Marks the order paid and allocates its ticket numbers in one step. Returns the new entries. */
  fulfilOrder(id: string, paidAt: string, reference: string): Promise<Entry[]>;
  failOrder(id: string): Promise<void>;
  countEntries(drawSlug: string): Promise<number>;
  /** Adds entries that don't come from an order (free, postal, plan), numbered in the same sequence. */
  addEntries(drawSlug: string, memberId: string, quantity: number, source: "free" | "postal" | "plan"): Promise<Entry[]>;
  listEntries(filter: { memberId?: string; drawSlug?: string; orderId?: string }): Promise<Entry[]>;
}

export class EmailTakenError extends Error {}

class MemoryStore implements Store {
  private members = new Map<string, Member>();
  private invoices: Invoice[] = [];
  private events = new Set<string>();
  private orders = new Map<string, TicketOrder>();
  private entries: Entry[] = [];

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
  async createOrder(o: Omit<TicketOrder, "id" | "createdAt" | "status">) {
    const order: TicketOrder = { ...o, id: `ord_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`, status: "pending", createdAt: new Date().toISOString() };
    this.orders.set(order.id, order);
    return order;
  }
  async getOrder(id: string) {
    return this.orders.get(id) ?? null;
  }
  async fulfilOrder(id: string, paidAt: string, reference: string) {
    const o = this.orders.get(id);
    if (!o) throw new Error("NOT_FOUND");
    if (o.status === "paid") return this.entries.filter((e) => e.orderId === id);
    this.orders.set(id, { ...o, status: "paid", paidAt, paymentReference: reference });
    let next = (await this.countEntries(o.drawSlug)) + 1;
    const created: Entry[] = [];
    for (let i = 0; i < o.quantity; i++) {
      created.push({ drawSlug: o.drawSlug, ticketNumber: next++, memberId: o.memberId, orderId: id, source: "paid", createdAt: paidAt });
    }
    this.entries.push(...created);
    return created;
  }
  async failOrder(id: string) {
    const o = this.orders.get(id);
    if (o && o.status === "pending") this.orders.set(id, { ...o, status: "failed" });
  }
  async addEntries(drawSlug: string, memberId: string, quantity: number, source: "free" | "postal" | "plan") {
    let next = (await this.countEntries(drawSlug)) + 1;
    const at = new Date().toISOString();
    const created: Entry[] = Array.from({ length: quantity }, () => ({ drawSlug, ticketNumber: next++, memberId, orderId: null, source, createdAt: at }));
    this.entries.push(...created);
    return created;
  }
  async countEntries(drawSlug: string) {
    return this.entries.filter((e) => e.drawSlug === drawSlug).length;
  }
  async listEntries(f: { memberId?: string; drawSlug?: string; orderId?: string }) {
    return this.entries.filter(
      (e) => (!f.memberId || e.memberId === f.memberId) && (!f.drawSlug || e.drawSlug === f.drawSlug) && (!f.orderId || e.orderId === f.orderId),
    );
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
