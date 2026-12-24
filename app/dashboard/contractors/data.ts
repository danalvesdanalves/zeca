export type Contractor = {
  company: string | null;
  phone: string | null;
  email: string | null;
};

/** Groups the trades so sixteen rows stay scannable. */
export type Category = "Systems" | "Envelope" | "Interiors" | "Ongoing";

export type Trade = {
  id: string;
  category: Category;
  /** The trade itself, e.g. "Plumbing". */
  name: string;
  /** What this trade is called for, so the right number gets dialed. */
  covers: string;
  contractors: Contractor[];
};

const noContractor: Contractor = {
  company: null,
  phone: null,
  email: null,
};

const trade = (
  category: Category,
  id: string,
  name: string,
  covers: string,
  contractors: Contractor[] = [noContractor],
): Trade => ({ id, category, name, covers, contractors });

/**
 * One row per trade, each holding a list of contractors so a trade can carry a
 * primary and a backup once the real numbers are in.
 */
export const trades: Trade[] = [
  trade(
    "Systems",
    "plumbing",
    "Plumbing",
    "Pipes, water heaters, fixtures, leaks",
  ),
  trade(
    "Systems",
    "electrical",
    "Electrical",
    "Wiring, panels, outlets, lighting",
  ),
  trade("Systems", "hvac", "HVAC", "Boilers, furnaces, A/C, ductwork"),
  trade("Envelope", "roofing", "Roofing", "Roof, flashing, gutters, leaks"),
  trade("Envelope", "masonry", "Masonry", "Brick, concrete, steps, foundation"),
  trade("Interiors", "carpentry", "Carpentry", "Framing, doors, trim, stairs"),
  trade(
    "Envelope",
    "windows",
    "Windows & doors",
    "Glass, sashes, screens, entry doors",
  ),
  trade(
    "Interiors",
    "painting",
    "Painting",
    "Interior and exterior paint, patching",
  ),
  trade(
    "Interiors",
    "flooring",
    "Flooring",
    "Hardwood, tile, carpet, subfloor",
  ),
  trade(
    "Interiors",
    "appliances",
    "Appliance repair",
    "Stoves, refrigerators, laundry",
  ),
  trade(
    "Systems",
    "drain",
    "Sewer & drain",
    "Main line, drain clearing, backups",
  ),
  trade("Interiors", "locksmith", "Locksmith", "Locks, keys, entry hardware"),
  trade("Ongoing", "fire", "Fire safety", "Alarms, extinguishers, inspections"),
  trade("Ongoing", "pest", "Pest control", "Rodents, insects, prevention"),
  trade(
    "Ongoing",
    "grounds",
    "Landscaping & snow",
    "Grounds, walkways, snow removal",
  ),
  trade("Ongoing", "cleaning", "Cleaning", "Common areas, turnovers, trash"),
];

export const categories: Category[] = [
  "Systems",
  "Envelope",
  "Interiors",
  "Ongoing",
];

export const tradesByCategory = (category: Category): Trade[] =>
  trades.filter((trade) => trade.category === category);
