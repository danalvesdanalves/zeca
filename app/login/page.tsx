import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "ZECA Properties · Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.wordmark}>ZECA PROPERTIES</h1>
        <p className={styles.intro}>Sign in to the internal dashboard.</p>
        <LoginForm />
      </div>
    </main>
  );
}
