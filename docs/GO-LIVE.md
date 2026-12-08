# Go-live: what still blocks real charges

The site runs the full member journey today (join, pay, renew, fail, cancel, invoices) against a **test processor**.
Nobody can be charged until every item below is done and `PAYMENTS_MODE=live` + `PAYMENTS_LIVE_APPROVED=true` are set.

## Payments
- [ ] Processor chosen and contract signed (candidates: Cashflows, DNA Payments, Acquired.com) for **recurring card payments** in this business model.
- [ ] Adapter built in `packages/payments` for that processor (hosted payment page, webhooks with signature check, cancel). Tested in the processor's own test environment.
- [ ] Merchant account settled to a TREATWISH LTD business bank account.
- [ ] 3-D Secure (SCA) on the first payment; later renewals as merchant-initiated transactions.

## Company and tax
- [ ] TREATWISH LTD incorporated; company number added in `packages/core/src/company.ts`.
- [ ] VAT registration decision (price is shown as £11.90 including VAT).

## Legal
- [ ] Membership Terms, Privacy Policy and Cookie Policy reviewed by a solicitor (Consumer Rights Act 2015, Consumer Contracts Regulations 2013, DMCC Act 2024 subscription rules, UK GDPR).
- [ ] Prize draws: Gambling Act 2005 free-entry route, CAP Code; then `DRAWS_ENABLED` + `DRAWS_LEGAL_APPROVED`.
- [ ] Draw terms (`/legal/draw-terms`) reviewed by a solicitor, incl. the prize competitions code of practice (DMCC Act 2024), skill question wording, postal entry handling and independent random winner selection.
- [ ] Accountant confirms VAT on paid draw tickets (site charges £5.00 + 20% VAT = £6.00; change `TICKET_NET_PENCE` / `TICKET_VAT_RATE` in `packages/core/src/draws.ts` only).
- [ ] Payment processor confirms it accepts prize draw ticket sales (some treat them as restricted).
- [ ] Database reserves entries when an order is created so the maximum can't be exceeded by simultaneous checkouts (see TODO in `buyTickets`).
- [ ] Real draws added to `REAL_DRAWS` (or the database) only once the prize is secured; example draws never show outside test mode.
- [ ] Process for logging postal entries (same ticket sequence) and an auditable record of the winner selection.

## Product
- [ ] Benefits supplier contracted (Spendstream chosen), so the benefits sold exist. Confirm which retailers are in our catalogue and that we may name them; logos only with written permission. Then set `SHOW_PARTNER_BRANDS` + `SUPPLIER_CONTRACT_SIGNED`.
- [ ] Database (Supabase) replacing the in-memory store, with backups.
- [ ] Transactional emails: welcome, receipt, failed payment, cancellation confirmation.
- [ ] Hosting and domain (treatwish.co.uk) with HTTPS; `SESSION_SECRET` set.
- [ ] Photos licensed and listed in `apps/web/public/images/CREDITS.md`.
