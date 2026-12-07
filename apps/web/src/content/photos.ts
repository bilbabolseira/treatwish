/**
 * Photo slots. Put each file in apps/web/public/images/ with the name below.
 * Until a file exists, the slot shows a branded gradient so the layout never breaks.
 * Style for every photo: natural, real-life, warm light, aspirational but believable, people in Great Britain.
 * Never casino-like (no chips, slot machines, neon, piles of cash).
 * Record the source and licence of every photo in public/images/CREDITS.md.
 */
export type PhotoSlot = { file: string; alt: string; brief: string };

export const PHOTOS = {
  hero: { file: "hero.jpg", alt: "Friends laughing over brunch in a sunny London café", brief: "Friends or a couple enjoying a treat: brunch, shopping street, golden-hour light. Landscape, people off-centre so the member card can sit on top." },
  savings: { file: "savings.jpg", alt: "A woman carrying shopping bags on a high street", brief: "Everyday shopping: high street, supermarket or coffee, relaxed and smiling." },
  giftcards: { file: "giftcards.jpg", alt: "Someone opening a gift at home", brief: "Gift or gift card being given or opened at home, warm and personal." },
  rewards: { file: "rewards.jpg", alt: "A couple on a coastal road trip at sunset", brief: "Aspirational moment: road trip, convertible, sea view, sunset." },
  prizeCar: { file: "prize-car.jpg", alt: "A new car parked on a quiet street", brief: "A modern car (no visible brand badge) on a clean street or driveway." },
  prizeHome: { file: "prize-home.jpg", alt: "A bright modern home with a garden", brief: "Bright modern British home, garden or interior with natural light." },
  prizeTravel: { file: "prize-travel.jpg", alt: "A turquoise sea seen from a holiday villa", brief: "Holiday destination: beach, villa, pool or city break." },
  prizeExperience: { file: "prize-experience.jpg", alt: "Hot air balloons over the countryside at sunrise", brief: "Experience: balloon ride, spa day, concert or fine dining." },
  app: { file: "app.jpg", alt: "A woman smiling at her phone in a café", brief: "Person using a phone in a real setting (café, street, sofa); screen not visible." },
  about: { file: "about.jpg", alt: "Friends walking together through a park", brief: "Group of friends or family, candid and happy, outdoors in Britain." },
} satisfies Record<string, PhotoSlot>;

export type PhotoKey = keyof typeof PHOTOS;
