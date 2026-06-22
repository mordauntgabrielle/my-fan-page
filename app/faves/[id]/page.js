import Link from 'next/link';
import { items } from '../../data'; 
import LikeButton from '../../components/LikeButton'; 



export default async function DetailPage({ params }) {
  const { id } = await params;
  const item = items.find((fave) => fave.id === id);

  if (!item) {
    return (
      <div className={styles.errorWrapper}>
        <h2>Item not found</h2>
        <Link href="/" className={styles.backLink}>
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <main className={styles.pageContainer}>
      <Link href="/" className={styles.backLink}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M15 8H1M1 8L8 15M1 8L8 1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Back to Journal</span>
      </Link>

      <article className={styles.gridCanvas}>
        <div className={styles.visualFrame}>
          <img src={item.image} alt={item.name} className={styles.heroImage} />
          <div className={styles.scrimOverlay} />
        </div>

        <div className={styles.contentCanvas}>
          <div className={styles.metaHeader}>
            <span className={styles.emojiBadge}>{item.emoji}</span>
            <div className={styles.stars}>
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </div>
          </div>

          <h1 className={styles.mainTitle}>{item.name}</h1>
          <p className={styles.descriptionText}>{item.blurb}</p>

          <div className={styles.interactiveFooter}>
            <span className={styles.statusLabel}>Saved to Favorites</span>
            <LikeButton />
          </div>
        </div>
      </article>
    </main>
  );
}
