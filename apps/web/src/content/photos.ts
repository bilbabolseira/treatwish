/**
 * Photo slots. Put each file in apps/web/public/images/ with the name below.
 * Until a file exists, the slot shows a branded gradient so the layout never breaks.
 * Style for every photo: natural, real-life, warm light, aspirational but believable, people in Great Britain.
 * Never casino-like (no chips, slot machines, neon, piles of cash).
 * Record the source and licence of every photo in public/images/CREDITS.md.
 */
export type PhotoSlot = { file: string; alt: string; brief: string };

export const PHOTOS = {
  hero: { file: "hero.jpg", alt: "Two friends laughing over coffee at a sunny pavement café in London", brief: "Friends or a couple enjoying a treat: brunch, shopping street, golden-hour light. Landscape, people off-centre so the member card can sit on top." },
  savings: { file: "savings.jpg", alt: "A woman in a camel coat walking along a high street with shopping bags", brief: "Everyday shopping: high street, supermarket or coffee, relaxed and smiling." },
  giftcards: { file: "giftcards.jpg", alt: "A father giving his smiling daughter a gift wrapped with a plum ribbon", brief: "Gift or gift card being given or opened at home, warm and personal." },
  rewards: { file: "rewards.jpg", alt: "A couple in an open-top car on a coastal road at sunset", brief: "Aspirational moment: road trip, convertible, sea view, sunset." },
  prizeCar: { file: "prize-car.jpg", alt: "A plum-coloured SUV parked outside a country house", brief: "A modern car (no visible brand badge) on a clean street or driveway." },
  prizeHome: { file: "prize-home.jpg", alt: "A modern country home with large windows at sunset", brief: "Bright modern British home, garden or interior with natural light." },
  prizeTravel: { file: "prize-travel.jpg", alt: "A villa terrace with sun loungers and an infinity pool overlooking the sea", brief: "Holiday destination: beach, villa, pool or city break." },
  prizeExperience: { file: "prize-experience.jpg", alt: "Hot air balloons over a misty valley at sunrise", brief: "Experience: balloon ride, spa day, concert or fine dining." },
  app: { file: "app.jpg", alt: "A woman smiling at her phone in a café with a latte", brief: "Person using a phone in a real setting (café, street, sofa); screen not visible." },
  about: { file: "about.jpg", alt: "Four friends walking and laughing in a park in autumn", brief: "Group of friends or family, candid and happy, outdoors in Britain." },
  membership: { file: "membership.jpg", alt: "Friends enjoying brunch together at a London café", brief: "Group of friends at a café table, London street behind." },
} satisfies Record<string, PhotoSlot>;

export type PhotoKey = keyof typeof PHOTOS;
