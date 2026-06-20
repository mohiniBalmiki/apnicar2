import React from 'react';
import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div className={styles.wrap}>
      <div className={styles.spinner} />
      <p className={styles.text}>Fetching vehicles from NHTSA API…</p>
      <p className={styles.sub}>Calling live REST endpoints</p>
    </div>
  );
}
