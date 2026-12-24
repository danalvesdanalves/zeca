import type { ReactNode } from "react";
import { DashboardNav } from "./nav";
import styles from "./dashboard.module.css";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.wordmark}>ZECA PROPERTIES</h1>
          <form action="/api/logout" method="post">
            <button className={styles.signOut} type="submit">
              Sign out
            </button>
          </form>
        </header>

        <DashboardNav />

        {children}
      </div>
    </div>
  );
}
