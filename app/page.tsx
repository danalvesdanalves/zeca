"use client";

import { useState } from "react";
import { listings } from "./listings";
import styles from "./page.module.css";

export default function Page() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((openId) => openId !== id)
        : [...current, id],
    );

  return (
    <main className={styles.page}>
      <h1 className={styles.wordmark}>ZECA</h1>

      <section className={styles.listings}>
        {listings.map((listing) => {
          const isOpen = openIds.includes(listing.id);
          const descriptionId = `${listing.id}-description`;

          return (
            <div key={listing.id} className={styles.listing}>
              <span
                className={styles.inquire}
                data-available={listing.inquireAvailable}
              >
                Inquire
              </span>

              <button
                type="button"
                className={styles.address}
                onClick={() => toggle(listing.id)}
                aria-expanded={isOpen}
                aria-controls={descriptionId}
              >
                {listing.address}
              </button>

              <div
                id={descriptionId}
                className={styles.descriptionWrap}
                data-open={isOpen}
                inert={!isOpen}
              >
                <div className={styles.descriptionInner}>
                  <p className={styles.description}>{listing.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
