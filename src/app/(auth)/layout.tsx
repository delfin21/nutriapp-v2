import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./auth.module.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>
          NUTRI APP
        </Link>

        <Link href="/" className={styles.back}>
          ← Back to home
        </Link>
      </header>

      <main className={styles.content}>
        <section className={styles.intro}>
          <h1>
            Fresh crops.
            <br />
            Stronger connections.
          </h1>

          <p>
            Connect with local farmers and discover agricultural products from
            CALABARZON.
          </p>

          <div className={styles.roleHints}>
            <div className={styles.hint}>
              <strong>Buyer</strong>
              <span>
                Shop approved listings, chat with farmers and manage your
                orders.
              </span>
            </div>

            <div className={styles.hint}>
              <strong>Farmer</strong>
              <span>
                Create your shop, complete verification and reach buyers.
              </span>
            </div>
          </div>
        </section>

        <section className={styles.panel} aria-label="Authentication form">
          {children}
        </section>
      </main>

      <footer className={styles.footer}>
        Nutri App · Portfolio demonstration
      </footer>
    </div>
  );
}
