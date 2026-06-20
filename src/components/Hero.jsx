import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>India's Smartest Car Browser</p>
        <h1 className={styles.title}>
          Find Your <span className={styles.accent}>Dream Car</span>
          <br />
          Powered by Live Data
        </h1>
        <p className={styles.subtitle}>
          Real vehicle data fetched directly from the NHTSA REST API.
          Browse makes, models, specs, and pricing — all dynamic, all live.
        </p>
        <div className={styles.pills}>
          <span className={styles.pill}>⚡ Live REST API</span>
          <span className={styles.pill}>🚗 12 Makes</span>
          <span className={styles.pill}>📊 Real Vehicle Data</span>
        </div>
      </div>
      <div className={styles.visual}>
        <div className={styles.bigEmoji}>🏎</div>
        <div className={styles.glow} />
      </div>
    </section>
  );
}
