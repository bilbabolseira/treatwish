import { z } from "zod";

export const ELIGIBLE_NATIONS = ["England", "Scotland", "Wales"] as const;
export const MIN_AGE = 18;
export const MIN_PASSWORD = 10;

export function ageOn(dateOfBirth: string, today: Date): number {
  const [y, m, d] = dateOfBirth.split("-").map(Number) as [number, number, number];
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
  return age;
}

export const signUpSchema = z
  .object({
    firstName: z.string().trim().min(1, "Please enter your first name.").max(60),
    lastName: z.string().trim().min(1, "Please enter your last name.").max(60),
    email: z.string().trim().toLowerCase().max(254).email({ message: "Please enter a valid email address." }),
    password: z.string().min(MIN_PASSWORD, `Please use at least ${MIN_PASSWORD} characters.`).max(200),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter your date of birth."),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s()-]/g, "").replace(/^\+44/, "0").replace(/^0044/, "0"))
      .refine((v) => /^07\d{9}$/.test(v), "Please enter a UK mobile number, like 07700 900123."),
    nation: z.enum(ELIGIBLE_NATIONS, { message: "Membership is open to people living in England, Scotland or Wales." }),
    /** Separate, optional, unticked by default (UK GDPR / PECR). */
    marketingEmail: z.boolean().default(false),
    marketingSms: z.boolean().default(false),
  })
  .refine((v) => ageOn(v.dateOfBirth, new Date()) >= MIN_AGE, { message: "You need to be 18 or over to join.", path: ["dateOfBirth"] });

export type SignUpInput = z.input<typeof signUpSchema>;
export type SignUp = z.output<typeof signUpSchema>;

export const logInSchema = z.object({
  email: z.string().trim().toLowerCase().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, "Please enter your password."),
});

/** Version of the membership terms a member accepts at checkout; stored with the subscription. */
export const TERMS_VERSION = "draft-2026-12-07";
