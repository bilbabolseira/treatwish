import type { Metadata } from "next";
import Link from "next/link";
import { formatGBP, TICKET_PRICE_PENCE } from "@treatwish/core";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Prize Draw Terms" };

// DRAFT: must be reviewed by a solicitor before any real draw opens (Gambling Act 2005 s.14 / Sch.2 free entry
// and skill tests, CAP Code section 8, DMCC Act 2024 and the prize competitions code of practice).
export default function DrawTerms() {
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;
  return (
    <LegalPage title="Prize Draw Terms" subtitle="Version draft-2026-12-08b. These general terms apply to every treatwish. draw, together with the details on each draw’s page.">
      <h2>1. The promoter</h2>
      <p>Draws are run by {company.legalName}, {company.address.join(", ")}. Contact us at {mail}.</p>
      <h2>2. Who can enter</h2>
      <p>
        You must be 18 or over and live in England, Scotland or Wales. Our staff, their households and anyone professionally connected with a draw
        can’t enter. We may ask for proof of age, identity and address before giving a prize.
      </p>
      <h2>3. Each draw’s details</h2>
      <p>
        Each draw’s page shows the prize, any cash alternative, the ticket price, the date and time of the draw (UK time), the limit of paid
        tickets per person and the question. Unless a draw’s page says otherwise there is no cap on the total number of entries. Paid and free
        entries close one hour before the draw. These details are fixed when the draw opens and are never changed, extended or reduced, whatever
        the number of entries. A draw only opens once the prize is secured.
      </p>
      <h2>4. Paid entry</h2>
      <p>
        The ticket price is shown on each draw’s page, including VAT (for example {formatGBP(TICKET_PRICE_PENCE)} in most big draws). You need a
        free treatwish. account and must answer the question correctly. Payment is taken by our payment provider; your ticket numbers appear in your account once payment
        is confirmed. An entry with a wrong answer isn’t accepted and you won’t be charged for it.
      </p>
      <h2 id="free-entry">5. Free entry</h2>
      <p>
        You can enter any draw for free, once per draw: online, by answering the question on the draw’s page while logged in to your free
        account, or by post. A free entry has exactly the same chance of winning as a paid ticket, and the free route stays open until entries
        close, just like paid entries. For postal entry, send a letter or postcard by first or second class post to {company.legalName} (Free entry),{" "}
        {company.address.join(", ")}, with your full name, postal address, email address, date of birth, the name of the draw and your answer to
        its question. One entry per envelope. It must arrive before entries close. Each person can make one free entry per draw, online or by
        post. Free entries are given a ticket number in the same sequence as paid entries. We won’t accept bulk, illegible or
        incomplete entries or entries sent by courier.
      </p>
      <h2>5a. Tickets included in a membership</h2>
      <p>Tickets included in a Plus or Premium membership are entered automatically, are numbered in the same sequence and have the same chance as any other entry.</p>
      <h2>6. The question</h2>
      <p>Every entry, paid or free, must answer the draw’s question correctly. Wrong answers are not entered into the draw.</p>
      <h2>7. Choosing the winner</h2>
      <p>
        At the time shown on the draw’s page, one winning ticket number is picked at random from all valid entries using an independent,
        verifiable random process. The draw always goes ahead, however many entries there are. We keep a record of all entries and of how the winner was chosen.
      </p>
      <h2>8. Telling the winner</h2>
      <p>
        We’ll contact the winner by email and phone within 7 days of the draw. If we can’t reach them, or they don’t reply within 14 days, or
        they aren’t eligible, we’ll pick a new winner the same way. We publish the winner’s first name and town (with their agreement) on our site.
      </p>
      <h2>9. Prizes</h2>
      <p>
        The prize is as described on the draw’s page. Where a cash alternative is offered, the winner can choose it instead. Prizes can’t be
        transferred or exchanged except as stated. If a prize becomes unavailable for reasons beyond our control, we’ll give a prize of equal or
        greater value.
      </p>
      <h2>10. If a draw is cancelled</h2>
      <p>If we have to cancel a draw, we’ll refund every paid entry in full and tell everyone who entered.</p>
      <h2>11. Your data</h2>
      <p>
        We use your details to run the draw and contact the winner, as set out in our <Link href="/legal/privacy">Privacy Policy</Link>.
      </p>
      <h2>12. Spending responsibly</h2>
      <p>
        Each draw has a limit per person. Only spend what you can afford. If you’d like us to block you from buying tickets, email {mail} and we’ll
        do it straight away.
      </p>
    </LegalPage>
  );
}
