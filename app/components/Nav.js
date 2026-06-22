import Link from 'next/link';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.dockWrapper}>
      <div className={styles.dockContainer}>
        <Link href="/" className={styles.dockLink}>
          Home
        </Link>
        <div className={styles.divider}></div>
        <Link href="/about" className={styles.dockLink}>
          About
        </Link>
      </div>
    </nav>
  );
}
