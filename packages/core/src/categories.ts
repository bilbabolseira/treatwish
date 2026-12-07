export type IconName =
  | "cart" | "food" | "bag" | "shirt" | "plane" | "car" | "ticket" | "heart" | "phone" | "gift" | "coins" | "star";

/** Benefit categories being planned. Partners and offers are named only once agreed. */
export const BENEFIT_CATEGORIES: ReadonlyArray<{ name: string; icon: IconName }> = [
  { name: "Supermarkets", icon: "cart" },
  { name: "Food & Dining", icon: "food" },
  { name: "Shopping", icon: "bag" },
  { name: "Fashion", icon: "shirt" },
  { name: "Travel & Hotels", icon: "plane" },
  { name: "Fuel & Motoring", icon: "car" },
  { name: "Entertainment", icon: "ticket" },
  { name: "Health & Fitness", icon: "heart" },
  { name: "Technology", icon: "phone" },
  { name: "Gift Cards", icon: "gift" },
  { name: "Cashback", icon: "coins" },
  { name: "Experiences", icon: "star" },
];

export const CATEGORY_NAMES = BENEFIT_CATEGORIES.map((c) => c.name);
