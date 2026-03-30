import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <h1 className={styles.title}>404</h1>
        <p className={styles.text}>The page you are looking for does not exist.</p>
        <Link href="/" className={styles.link}>
          Return Home
        </Link>
      </main>
    </div>
  );
}
