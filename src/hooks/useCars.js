import { useState, useEffect } from 'react';
import { fetchModelsByMakeYear } from '../utils/api';
import {
  FEATURED_MAKES,
  MAKE_EMOJI,
  FUEL_TYPES,
  BODY_TYPES,
  MAKE_DESCRIPTIONS,
  YEARS,
  FALLBACK_MODELS,
} from '../utils/constants';

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildCar(id, make, model, year) {
  return {
    id,
    make,
    model,
    year,
    fuel: randomFrom(FUEL_TYPES),
    body: randomFrom(BODY_TYPES),
    price: 8 + Math.floor(Math.random() * 85),
    mileage: Math.floor(Math.random() * 25 + 12),
    seats: randomFrom([2, 4, 5, 7]),
    hp: Math.floor(Math.random() * 280 + 80),
    torque: Math.floor(Math.random() * 300 + 120),
    topSpeed: Math.floor(Math.random() * 100 + 140),
    emoji: MAKE_EMOJI[make] || '🚗',
    desc: MAKE_DESCRIPTIONS[make] || MAKE_DESCRIPTIONS.DEFAULT,
  };
}

export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState('fetching');

  useEffect(() => {
    let cancelled = false;

    async function loadCars() {
      setLoading(true);
      setError(null);
      const results = [];

      try {
        const fetches = FEATURED_MAKES.map(async (make, i) => {
          const year = randomFrom(YEARS);
          let models = [];

          try {
            models = await fetchModelsByMakeYear(make, year);
          } catch {
            models = [];
          }

          const fallback = FALLBACK_MODELS[make] || ['Sport', 'Pro', 'GT'];
          const model =
            models.length > 0
              ? randomFrom(models.slice(0, 6))
              : randomFrom(fallback);

          return buildCar(i, make, model, year);
        });

        const settled = await Promise.allSettled(fetches);
        settled.forEach((result) => {
          if (result.status === 'fulfilled') {
            results.push(result.value);
          }
        });

        if (!cancelled) {
          setCars(results);
          setApiStatus(results.length > 0 ? 'live' : 'fallback');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setApiStatus('error');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCars();
    return () => { cancelled = true; };
  }, []);

  return { cars, loading, error, apiStatus };
}
