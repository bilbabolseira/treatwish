import { z } from "zod";
import { CATEGORY_NAMES } from "./categories";

export const NATIONS = ["England", "Scotland", "Wales", "Northern Ireland", "Outside the UK"] as const;
export const PRICE_FIT = ["Yes, definitely", "Probably", "Only at a lower price", "Not sure yet"] as const;
export const MAX_INTERESTS = 3;

const utm = z.string().trim().max(100).optional();

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email({ message: "Please enter a valid email address." }),
  firstName: z.string().trim().max(60).optional(),
  nation: z.enum(NATIONS, { message: "Please tell us where you live." }),
  interests: z
    .array(z.enum(CATEGORY_NAMES as [string, ...string[]]))
    .max(MAX_INTERESTS, { message: `Please pick up to ${MAX_INTERESTS}.` })
    .default([]),
  priceFit: z.enum(PRICE_FIT).optional(),
  over18: z.literal(true, { message: "You need to be 18 or over to join." }),
  consent: z.literal(true, { message: "Please tick the box so we can email you about the launch." }),
  utmSource: utm,
  utmMedium: utm,
  utmCampaign: utm,
  utmContent: utm,
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
export type WaitlistEntry = z.output<typeof waitlistSchema>;

/** Version of the consent wording shown next to the checkbox; stored with each sign-up. */
export const WAITLIST_CONSENT_VERSION = "2026-12-07";
