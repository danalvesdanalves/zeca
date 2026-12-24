import { listings } from "../listings";

/** Every building has the same six units: two per floor, left and right. */
export const UNIT_IDS = ["1L", "1R", "2L", "2R", "3L", "3R"] as const;

export type UnitId = (typeof UNIT_IDS)[number];

/** `null` means "not filled in yet" and renders as a placeholder dash. */
export type UnitStatus = "occupied" | "vacant" | null;

export type Unit = {
  id: UnitId;
  tenantName: string | null;
  tenantPhone: string | null;
  /** Cents, matching Stripe's amount convention. */
  monthlyRentCents: number | null;
  status: UnitStatus;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
};

export type Building = {
  id: string;
  address: string;
  units: Unit[];
};

const emptyUnit = (id: UnitId): Unit => ({
  id,
  tenantName: null,
  tenantPhone: null,
  monthlyRentCents: null,
  status: null,
  stripeCustomerId: null,
  stripeSubscriptionId: null,
});

type UnitOverrides = Partial<Record<UnitId, Partial<Omit<Unit, "id">>>>;

const buildUnits = (overrides: UnitOverrides): Unit[] =>
  UNIT_IDS.map((id) => ({ ...emptyUnit(id), ...overrides[id] }));

/**
 * Fill tenants in here, keyed by building id then unit.
 *
 * tenants.franklin = {
 *   "1L": {
 *     tenantName: "Jane Doe",
 *     tenantPhone: "(201) 555-0142",
 *     monthlyRentCents: 220000,
 *     status: "occupied",
 *   },
 * };
 */
const tenants: Record<string, UnitOverrides> = {
  franklin: {},
  devon: {},
};

export const buildings: Building[] = listings.map((listing) => ({
  id: listing.id,
  address: listing.address,
  units: buildUnits(tenants[listing.id] ?? {}),
}));

/**
 * Sums rent across occupied units. Returns null while no unit has rent on it,
 * so the dashboard shows a placeholder instead of a misleading $0.
 *
 * Once Stripe is connected this should read live subscription amounts rather
 * than the static rent above.
 */
export const monthlyRecurringRevenue = (units: Unit[]): number | null => {
  const billed = units.filter(
    (unit) => unit.status === "occupied" && unit.monthlyRentCents != null,
  );
  if (billed.length === 0) return null;
  return billed.reduce(
    (total, unit) => total + (unit.monthlyRentCents ?? 0),
    0,
  );
};

/** Occupied count is null until at least one unit's status is known. */
export const occupancy = (
  units: Unit[],
): { occupied: number | null; total: number } => {
  const known = units.some((unit) => unit.status !== null);
  return {
    occupied: known
      ? units.filter((unit) => unit.status === "occupied").length
      : null,
    total: units.length,
  };
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatMoney = (cents: number | null): string | null =>
  cents == null ? null : usd.format(cents / 100);

export const allUnits = buildings.flatMap((building) => building.units);
