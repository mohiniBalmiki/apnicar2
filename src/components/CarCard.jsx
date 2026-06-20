import React from 'react';
import styles from './CarCard.module.css';

const FUEL_COLORS = {
  Electric: styles.tagGreen,
  Hybrid: styles.tagBlue,
  Gasoline: styles.tagYellow,
  Diesel: styles.tagGray,
};

export default function CarCard({ car, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(car)} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(car)}>
      <div className={styles.imgWrap}>
        <span className={styles.emoji}>{car.emoji}</span>
        <span className={styles.yearBadge}>{car.year}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.make}>{car.make}</p>
        <h3 className={styles.model}>{car.model}</h3>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${FUEL_COLORS[car.fuel] || styles.tagGray}`}>
            {car.fuel}
          </span>
          <span className={`${styles.tag} ${styles.tagBlue}`}>{car.body}</span>
        </div>
        <div className={styles.footer}>
          <div className={styles.price}>
            ₹{car.price}L
            <span className={styles.priceLabel}> onwards</span>
          </div>
          <div className={styles.mileage}>{car.mileage} kmpl</div>
        </div>
      </div>
    </div>
  );
}
