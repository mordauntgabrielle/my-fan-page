import Link from 'next/link';
import styles from './AboutPage.module.css';

export default function About() {
  return (
    <main className={styles.aboutPage}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.badge}>✨ About Me</div>

          <h1 className={styles.title}>About Gaby</h1>

          <p className={styles.subtitle}>
            Curating a dedicated balance between high-movement discipline and
            deep creative decompression.
          </p>
        </header>

        <section className={styles.glassCard}>
          <h2 className={styles.sectionTitle}>My Journey</h2>

          <p className={styles.sectionText}>
            I enjoy balancing creativity with ambition. Whether I'm creating
            artwork, exploring design concepts, or pursuing new challenges,
            I believe growth comes from combining discipline with imagination.
          </p>

          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🎨</div>

              <h3 className={styles.cardTitle}>Creative Calm</h3>

              <p className={styles.cardText}>
                Exploring artistic mediums, visual storytelling, design,
                and craftsmanship as a way to slow down and embrace creativity.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>⚡</div>

              <h3 className={styles.cardTitle}>Physical Energy</h3>

              <p className={styles.cardText}>
                Staying active through movement, challenges, and personal
                development to maintain focus, resilience, and motivation.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>🏛️</div>

              <h3 className={styles.cardTitle}>Architecture & Design</h3>

              <p className={styles.cardText}>
                Passionate about architecture, interior spaces, and creating
                environments that are both functional and visually meaningful.
              </p>
            </div>
          </div>
        </section>

        <div className={styles.divider}></div>

        <section className={styles.quoteSection}>
          <p className={styles.quote}>
            Creating a life where{" "}
            <span className={styles.highlight}>creativity</span>,
            <span className={styles.highlight}> discipline</span>, and
            <span className={styles.highlight}> curiosity</span> work together.
          </p>

          <Link href="/" className={styles.button}>
            Return to Gallery →
          </Link>
        </section>
      </div>
    </main>
  );
}