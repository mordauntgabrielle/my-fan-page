import styles from './Hero.module.css';

export default function Hero({ title, tagline }) {
  return (
    <header className={styles.heroContainer}>
      <div className={styles.ambientBadge}>
        <span className={styles.pulseDot}></span>
        Interactive Journal
      </div>
      <h1 className={styles.displayTitle}>{title}</h1>
      <p className={styles.leadSubtitle}>{tagline}</p>
    </header>
  );
}
