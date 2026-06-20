import React, { useEffect } from 'react';
import styles from './CarModal.module.css';

export default function CarModal({ car, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!car) return null;

  const specs = [
    { label: 'Year', value: car.year, icon: '📅' },
    { label: 'Fuel', value: car.fuel, icon: '⛽' },
    { label: 'Body Type', value: car.body, icon: '🚗' },
    { label: 'Mileage', value: `${car.mileage} kmpl`, icon: '🛣' },
    { label: 'Seating', value: `${car.seats} seats`, icon: '💺' },
    { label: 'Horsepower', value: `${car.hp} hp`, icon: '🏎' },
    { label: 'Torque', value: `${car.torque} Nm`, icon: '🔧' },
    { label: 'Top Speed', value: `${car.topSpeed} km/h`, icon: '💨' },
  ];

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label={`${car.make} ${car.model} details`}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">✕</button>

        <div className={styles.header}>
          <div className={styles.emojiWrap}>
            <span className={styles.emoji}>{car.emoji}</span>
          </div>
          <div className={styles.headerInfo}>
            <p className={styles.make}>{car.make}</p>
            <h2 className={styles.model}>{car.model}</h2>
            <div className={styles.tags}>
              <span className={styles.tagFuel}>{car.fuel}</span>
              <span className={styles.tagBody}>{car.body}</span>
              <span className={styles.tagYear}>{car.year}</span>
            </div>
          </div>
          <div className={styles.priceBlock}>
            <p className={styles.priceLabel}>Starting from</p>
            <p className={styles.price}>₹{car.price} Lakh</p>
          </div>
        </div>

        <p className={styles.desc}>{car.desc}</p>

        <h3 className={styles.specsTitle}>Specifications</h3>
        <div className={styles.specsGrid}>
          {specs.map((s) => (
            <div key={s.label} className={styles.spec}>
              <span className={styles.specIcon}>{s.icon}</span>
              <div>
                <p className={styles.specLabel}>{s.label}</p>
                <p className={styles.specValue}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.btnPrimary}>
            📞 Get Best Price
          </button>
          <button className={styles.btnSecondary}>
            🔖 Save to Wishlist
          </button>
          <button className={styles.btnGhost} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
