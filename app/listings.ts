export type Listing = {
  id: string;
  address: string;
  description: string;
  /** Inquiries are closed for every unit for now. */
  inquireAvailable: boolean;
};

export const listings: Listing[] = [
  {
    id: "franklin",
    address: "18 Franklin Ave. Harrison, NJ 07029",
    description:
      "A three-bedroom residence features a full kitchen, generous living and dining areas, and a private bathroom. Thoughtful amenities include ample storage, in-residence laundry, climate control, and refined finishes throughout.",
    inquireAvailable: false,
  },
  {
    id: "devon",
    address: "118 Devon St. Kearny, NJ 07032",
    description:
      "A modern two-bedroom residence features a full kitchen, open living and dining areas, and a private bathroom. Thoughtful amenities include ample storage, in-residence laundry, central air conditioning, and sleek contemporary finishes throughout.",
    inquireAvailable: false,
  },
];
