import React from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ totalCars }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🚗</span>
        <span className={styles.logoText}>
          Apni<span className={styles.accent}>Car</span>
        </span>
      </div>
      <div className={styles.center}>
        <span className={styles.apiBadge}>
          <span className={styles.dot} />
          Live · NHTSA Vehicle API
        </span>
      </div>
      <div className={styles.right}>
        <span className={styles.count}>{totalCars} vehicles</span>
      </div>
    </nav>
  );
}
