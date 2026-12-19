export const photos = {
  home: ['home-hero', 'Two business professionals overlooking Dar es Salaam from a high-rise office'],
  about: ['about-hero', 'DaKa World colleagues working together around a laptop'],
  contact: ['contact-hero', 'The Dar es Salaam skyline across the waterfront'],
  careers: ['careers-hero', 'Tanzanian colleagues collaborating in a light-filled office'],
  finance: ['finance-hero', 'Two business professionals discussing financing at a desk'],
  financeBanner: ['finance-banner', 'An entrepreneur discussing a project plan with a financing professional', 'jpg'],
  warehouse: ['warehouse', 'A warehouse manager checking inventory on a tablet'],
  trade: ['trade', 'A container ship and loading cranes at port'],
  bonds: ['bonds', 'Two professionals reviewing documents in a meeting'],
  work: ['meaningful-work', 'A smiling professional in a bright corporate office'],
  collaboration: ['collaboration', 'Colleagues sharing ideas over a laptop'],
  growth: ['growth', 'A professional looking ahead in a sunlit workplace'],
  supplier: ['supplier', 'A warehouse worker checking an order with a barcode scanner'],
  project: ['project', 'An engineer in safety gear at a construction site'],
  aboutIntro: ['about-intro', 'Two professionals looking out across Dar es Salaam'],
  aboutPartnership: ['about-partnership', 'A business professional seated at a meeting table'],
  careerBanner: ['career-banner', 'A young professional working in a sunlit office'],
  contactPartnership: ['contact-partnership', 'Three business professionals talking around a laptop during a partnership meeting'],
  executive: ['executive', 'A smiling executive seated by his office window'],
} as const

export type PhotoAsset = readonly [name: string, alt: string, format?: 'jpg']
