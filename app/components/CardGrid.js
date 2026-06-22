import Card from './Card';
import styles from './CardGrid.module.css';

export default function CardGrid({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((item, index) => (
        <div 
          key={item.id}
          className="animateEntrance"
          style={{ 
            animationDelay: `${0.5 + index * 0.07}s` 
          }}
        >
          <Card {...item} />
        </div>
      ))}
    </div>
  );
}
