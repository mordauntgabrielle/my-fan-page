'use client';
import Link from 'next/link';
import LikeButton from './LikeButton';
import styles from './Card.module.css';

export default function Card({ id, name, blurb, rating, emoji, image }) {
  return (
    <div className={styles.card}>
      {image && (
        <img 
          src={image} 
          alt={name} 
          className={styles.cardImage} 
        />
      )}
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem' }}>
        <span>{emoji}</span>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.3px' }}>{name}</h3>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', flexGrow: 1 }}>
        {blurb}
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ color: 'var(--accent-gold)', letterSpacing: '2px', fontSize: '0.85rem' }}>
          {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <LikeButton />
          <Link 
            href={`/faves/${id}`} 
            style={{ 
              color: 'var(--text-primary)', 
              fontSize: '0.85rem', 
              fontWeight: '600',
              textDecoration: 'none',
              background: 'rgba(0,0,0,0.04)',
              padding: '6px 12px',
              borderRadius: '12px'
            }}
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}
