export type Contractor = {
  company: string | null;
  phone: string | null;
  email: string | null;
};

export type Trade = {
  id: string;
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
  id: string,
  name: string,
  covers: string,
  contractors: Contractor[] = [noContractor],
): Trade => ({ id, name, covers, contractors });

/**
 * One row per trade, each holding a list of contractors so a trade can carry a
 * primary and a backup once the real numbers are in.
 */
export const trades: Trade[] = [
  trade("plumbing", "Plumbing", "Pipes, water heaters, fixtures, leaks"),
  trade("electrical", "Electrical", "Wiring, panels, outlets, lighting"),
  trade("hvac", "HVAC", "Boilers, furnaces, A/C, ductwork"),
  trade("roofing", "Roofing", "Roof, flashing, gutters, leaks"),
  trade("masonry", "Masonry", "Brick, concrete, steps, foundation"),
  trade("carpentry", "Carpentry", "Framing, doors, trim, stairs"),
  trade("windows", "Windows & doors", "Glass, sashes, screens, entry doors"),
  trade("painting", "Painting", "Interior and exterior paint, patching"),
  trade("flooring", "Flooring", "Hardwood, tile, carpet, subfloor"),
  trade("appliances", "Appliance repair", "Stoves, refrigerators, laundry"),
  trade("drain", "Sewer & drain", "Main line, drain clearing, backups"),
  trade("locksmith", "Locksmith", "Locks, keys, entry hardware"),
  trade("fire", "Fire safety", "Alarms, extinguishers, inspections"),
  trade("pest", "Pest control", "Rodents, insects, prevention"),
  trade("grounds", "Landscaping & snow", "Grounds, walkways, snow removal"),
  trade("cleaning", "Cleaning", "Common areas, turnovers, trash"),
];
