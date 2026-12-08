/**
 * Retailers available through the benefits supplier (Spendstream), as publicly listed on
 * spendstream.co.uk on 8 December 2026. Shown only when SHOW_PARTNER_BRANDS and
 * SUPPLIER_CONTRACT_SIGNED are both true. Before switching on:
 *  - confirm with Spendstream that each brand is in OUR catalogue and that we may name it;
 *  - logos only with written permission (supplier or brand owner);
 *  - no cashback rates here: they change and depend on our commercial terms.
 */
export const BENEFITS_SUPPLIER = "Spendstream";

export const PARTNER_BRANDS: ReadonlyArray<{ name: string; category: string }> = [
  { name: "Tesco", category: "Supermarkets" },
  { name: "Sainsbury’s", category: "Supermarkets" },
  { name: "Asda", category: "Supermarkets" },
  { name: "Marks & Spencer", category: "Shopping" },
  { name: "John Lewis", category: "Shopping" },
  { name: "Argos", category: "Shopping" },
  { name: "Currys", category: "Technology" },
  { name: "Boots", category: "Health & beauty" },
  { name: "ASOS", category: "Fashion" },
  { name: "Nike", category: "Fashion" },
  { name: "Adidas", category: "Fashion" },
  { name: "Costa Coffee", category: "Food & drink" },
  { name: "Starbucks", category: "Food & drink" },
  { name: "Just Eat", category: "Food & drink" },
  { name: "Deliveroo", category: "Food & drink" },
  { name: "Uber", category: "Travel" },
];
