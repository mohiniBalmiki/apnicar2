import React from 'react';
import styles from './Filters.module.css';
import { MAKE_EMOJI, FUEL_TYPES } from '../utils/constants';

export default function Filters({
  search, onSearch,
  fuel, onFuel,
  sort, onSort,
  activeMake, onMake,
  makes,
}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.search}
            type="text"
            placeholder="Search make or model…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clear} onClick={() => onSearch('')}>✕</button>
          )}
        </div>

        <select
          className={styles.select}
          value={fuel}
          onChange={(e) => onFuel(e.target.value)}
        >
          <option value="">All fuel types</option>
          {FUEL_TYPES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>

        <select
          className={styles.select}
          value={sort}
          onChange={(e) => onSort(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="year-desc">Year: Newest First</option>
          <option value="hp-desc">Horsepower: Most</option>
        </select>
      </div>

      <div className={styles.badges}>
        <button
          className={`${styles.badge} ${activeMake === '' ? styles.badgeActive : ''}`}
          onClick={() => onMake('')}
        >
          All
        </button>
        {makes.map((make) => (
          <button
            key={make}
            className={`${styles.badge} ${activeMake === make ? styles.badgeActive : ''}`}
            onClick={() => onMake(make)}
          >
            {MAKE_EMOJI[make] || '🚗'} {make}
          </button>
        ))}
      </div>
    </div>
  );
}
