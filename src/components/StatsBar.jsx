import React from 'react';
import styles from './StatsBar.module.css';

export default function StatsBar({ cars }) {
  const total = cars.length;
  const makes = new Set(cars.map((c) => c.make)).size;
  const avgPrice =
    total > 0
      ? Math.round(cars.reduce((s, c) => s + c.price, 0) / total)
      : 0;
  const electric = cars.filter((c) => c.fuel === 'Electric').length;

  const stats = [
    { label: 'Total Vehicles', value: total, icon: '🚗' },
    { label: 'Brands', value: makes, icon: '🏷' },
    { label: 'Avg Price', value: `₹${avgPrice}L`, icon: '💰' },
    { label: 'Electric', value: electric, icon: '⚡' },
  ];

  return (
    <div className={styles.bar}>
      {stats.map((s) => (
        <div key={s.label} className={styles.stat}>
          <span className={styles.icon}>{s.icon}</span>
          <div>
            <div className={styles.value}>{s.value}</div>
            <div className={styles.label}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
