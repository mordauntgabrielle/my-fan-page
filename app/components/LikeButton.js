'use client';
import styles from './LikeButton.module.css';

export default function LikeButton() {
  return (
    <label 
      className={styles.likeWrapper}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <input 
        type="checkbox" 
        className={styles.hiddenInput} 
        onClick={(e) => e.stopPropagation()} 
      />
      
      <div className={styles.likeBox}>
        <svg className={styles.heartShape} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
    </label>
  );
}
