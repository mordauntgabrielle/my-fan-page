import Image from "next/image";
import styles from "./Card.module.css";

export default function Card({ name, blurb, rating, emoji, image }) {
  return (
    <article className={styles.card}>
     
        {image && <img src={image} alt={name} className={styles.cardImage} />}
    
        <div className={styles.emoji}>{emoji}</div>
   
      <h2>{name}</h2>
      <p>{blurb}</p>
      <p className={styles.stars}>{"⭐".repeat(rating)}</p>
    </article>
  );
}