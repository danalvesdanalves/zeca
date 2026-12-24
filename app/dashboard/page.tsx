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

function Phone({ number }: { number: string | null }) {
  if (number == null) return <span className={styles.empty}>—</span>;
  return (
    <a
      className={styles.phoneLink}
      href={`tel:${number.replace(/[^\d+]/g, "")}`}
    >
      {number}
    </a>
  );
}

function Status({ unit }: { unit: Unit }) {
  if (unit.status === null) return <span className={styles.empty}>—</span>;
  return (
    <span className={styles.pill} data-status={unit.status}>
      {unit.status === "occupied" ? "Occupied" : "Vacant"}
    </span>
  );
}

const occupancyLabel = (units: Unit[]): string => {
  const { occupied, total } = occupancy(units);
  return `${occupied ?? "—"} / ${total}`;
};

export default function DashboardPage() {
  return (
    <>
      <section className={styles.summary}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Monthly recurring revenue</span>
          <span className={styles.statValue}>
            <Value>{formatMoney(monthlyRecurringRevenue(allUnits))}</Value>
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
        <section key={building.id} className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>{building.address}</h2>
            <div className={styles.cardMeta}>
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
                  <th className={styles.tenantPhone} scope="col">
                    Phone
                  </th>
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
                    <th className={styles.unit} scope="row">
                      {unit.id}
                    </th>
                    <td>
                      <Value>{unit.tenantName}</Value>
                    </td>
                    <td className={styles.tenantPhone}>
                      <Phone number={unit.tenantPhone} />
                    </td>
                    <td className={styles.rent}>
                      <Value>{formatMoney(unit.monthlyRentCents)}</Value>
                    </td>
                    <td className={styles.status}>
                      <Status unit={unit} />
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
    </>
  );
}
