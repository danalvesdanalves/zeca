import type { Metadata } from "next";
import { categories, tradesByCategory } from "./data";
import styles from "../dashboard.module.css";

export const metadata: Metadata = {
  title: "ZECA Properties · Contractors",
  robots: { index: false, follow: false },
};

function Value({ children }: { children: string | null }) {
  if (children == null) return <span className={styles.empty}>—</span>;
  return <>{children}</>;
}

export default function ContractorsPage() {
  return (
    <>
      {categories.map((category) => {
        const trades = tradesByCategory(category);

        return (
          <section key={category} className={styles.card}>
            <div className={styles.cardHead}>
              <h2 className={styles.cardTitle}>{category}</h2>
              <div className={styles.cardMeta}>
                <span>
                  <strong>{trades.length}</strong> trades
                </span>
              </div>
            </div>

            <div className={styles.tableScroll}>
              <table className={`${styles.table} ${styles.tradeTable}`}>
                <thead>
                  <tr>
                    <th className={styles.trade} scope="col">
                      Trade
                    </th>
                    <th className={styles.covers} scope="col">
                      Covers
                    </th>
                    <th scope="col">Company</th>
                    <th className={styles.phone} scope="col">
                      Phone
                    </th>
                    <th className={styles.email} scope="col">
                      Email
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {trades.map((trade) =>
                    trade.contractors.map((contractor, index) => (
                      <tr key={`${trade.id}-${index}`}>
                        <th className={styles.trade} scope="row">
                          {index === 0 ? trade.name : ""}
                        </th>
                        <td className={styles.covers}>
                          {index === 0 ? trade.covers : ""}
                        </td>
                        <td>
                          <Value>{contractor.company}</Value>
                        </td>
                        <td className={styles.phone}>
                          <Value>{contractor.phone}</Value>
                        </td>
                        <td className={styles.email}>
                          <Value>{contractor.email}</Value>
                        </td>
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <p className={styles.footnote}>
        Placeholder data. Add companies and numbers in{" "}
        <code>app/dashboard/contractors/data.ts</code>; a trade can hold more
        than one contractor if you want a primary and a backup.
      </p>
    </>
  );
}
