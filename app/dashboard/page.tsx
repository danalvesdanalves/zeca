import type { Metadata } from "next";
import {
  allUnits,
  buildings,
  formatMoney,
  monthlyRecurringRevenue,
  occupancy,
  type Unit,
} from "./data";
import styles from "./dashboard.module.css";

export const metadata: Metadata = {
  title: "ZECA Properties · Internal",
  robots: { index: false, follow: false },
};

/** Renders a value, or a muted dash when it has not been filled in yet. */
function Value({ children }: { children: string | null }) {
  if (children == null) return <span className={styles.empty}>—</span>;
  return <>{children}</>;
}

const statusLabel = (unit: Unit): string | null =>
  unit.status === "occupied"
    ? "Occupied"
    : unit.status === "vacant"
      ? "Vacant"
      : null;

const occupancyLabel = (units: Unit[]): string => {
  const { occupied, total } = occupancy(units);
  return `${occupied ?? "—"} / ${total}`;
};

export default function DashboardPage() {
  const portfolioMrr = monthlyRecurringRevenue(allUnits);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.wordmark}>ZECA PROPERTIES</h1>
        <form action="/api/logout" method="post">
          <button className={styles.signOut} type="submit">
            Sign out
          </button>
        </form>
      </header>

      <section className={styles.summary}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Monthly recurring revenue</span>
          <span className={styles.statValue}>
            <Value>{formatMoney(portfolioMrr)}</Value>
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Occupied</span>
          <span className={styles.statValue}>{occupancyLabel(allUnits)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Buildings</span>
          <span className={styles.statValue}>{buildings.length}</span>
        </div>
      </section>

      {buildings.map((building) => (
        <section key={building.id} className={styles.building}>
          <div className={styles.buildingHead}>
            <h2 className={styles.address}>{building.address}</h2>
            <div className={styles.buildingMeta}>
              <span>
                MRR{" "}
                <strong>
                  <Value>
                    {formatMoney(monthlyRecurringRevenue(building.units))}
                  </Value>
                </strong>
              </span>
              <span>
                Occupied <strong>{occupancyLabel(building.units)}</strong>
              </span>
            </div>
          </div>

          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.unit} scope="col">
                    Unit
                  </th>
                  <th scope="col">Tenant</th>
                  <th className={styles.rent} scope="col">
                    Rent
                  </th>
                  <th className={styles.status} scope="col">
                    Status
                  </th>
                  <th className={styles.stripe} scope="col">
                    Stripe
                  </th>
                </tr>
              </thead>
              <tbody>
                {building.units.map((unit) => (
                  <tr key={unit.id}>
                    <td className={styles.unit}>{unit.id}</td>
                    <td>
                      <Value>{unit.tenantName}</Value>
                    </td>
                    <td className={styles.rent}>
                      <Value>{formatMoney(unit.monthlyRentCents)}</Value>
                    </td>
                    <td className={styles.status}>
                      <Value>{statusLabel(unit)}</Value>
                    </td>
                    <td className={styles.stripe}>
                      <Value>{unit.stripeSubscriptionId}</Value>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <p className={styles.footnote}>
        Placeholder data. Stripe is not connected yet, so rent and MRR read from
        the static figures in <code>app/dashboard/data.ts</code> rather than
        live subscriptions.
      </p>
    </main>
  );
}
