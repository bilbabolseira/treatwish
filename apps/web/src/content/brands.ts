/**
 * Retailers available through the benefits supplier (Spendstream), as publicly listed on
 * spendstream.co.uk on 8 December 2026. Shown only when SHOW_PARTNER_BRANDS and
 * SUPPLIER_CONTRACT_SIGNED are both true. Before switching on:
 *  - confirm with Spendstream that each brand is in OUR catalogue and that we may name it;
 *  - logos (public/brands/<slug>.svg|png) only with written permission; swap in the official assets;
 *  - no cashback rates here: they change and depend on our commercial terms.
 */
export const BENEFITS_SUPPLIER = "Spendstream";

export const PARTNER_BRANDS: ReadonlyArray<{ name: string; slug: string; category: string }> = [
  { name: "Tesco", slug: "tesco", category: "Supermarkets" },
  { name: "Sainsbury’s", slug: "sainsburys", category: "Supermarkets" },
  { name: "Asda", slug: "asda", category: "Supermarkets" },
  { name: "Marks & Spencer", slug: "marksandspencer", category: "Shopping" },
  { name: "John Lewis", slug: "johnlewis", category: "Shopping" },
  { name: "Argos", slug: "argos", category: "Shopping" },
  { name: "Currys", slug: "currys", category: "Technology" },
  { name: "Boots", slug: "boots", category: "Health & beauty" },
  { name: "ASOS", slug: "asos", category: "Fashion" },
  { name: "Nike", slug: "nike", category: "Fashion" },
  { name: "Adidas", slug: "adidas", category: "Fashion" },
  { name: "Costa Coffee", slug: "costa", category: "Food & drink" },
  { name: "Starbucks", slug: "starbucks", category: "Food & drink" },
  { name: "Just Eat", slug: "justeat", category: "Food & drink" },
  { name: "Deliveroo", slug: "deliveroo", category: "Food & drink" },
  { name: "Uber", slug: "uber", category: "Travel" },
];
