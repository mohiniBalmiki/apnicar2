import React from 'react';
import CarCard from './CarCard';
import styles from './CarGrid.module.css';

export default function CarGrid({ cars, onSelect }) {
  if (cars.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🔍</span>
        <p className={styles.emptyTitle}>No vehicles found</p>
        <p className={styles.emptyText}>Try a different search or remove filters</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onClick={onSelect} />
      ))}
    </div>
  );
}
