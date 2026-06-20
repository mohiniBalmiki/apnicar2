import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Filters from './components/Filters';
import CarGrid from './components/CarGrid';
import CarModal from './components/CarModal';
import Loader from './components/Loader';
import { useCars } from './hooks/useCars';

export default function App() {
  const { cars, loading } = useCars();

  const [search, setSearch] = useState('');
  const [fuel, setFuel] = useState('');
  const [sort, setSort] = useState('default');
  const [activeMake, setActiveMake] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);

  const makes = useMemo(
    () => [...new Set(cars.map((c) => c.make))].sort(),
    [cars]
  );

  const filteredCars = useMemo(() => {
    let result = cars.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.make.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q);
      const matchFuel = !fuel || c.fuel === fuel;
      const matchMake = !activeMake || c.make === activeMake;
      return matchSearch && matchFuel && matchMake;
    });

    switch (sort) {
      case 'price-asc':  result = [...result].sort((a, b) => a.price - b.price); break;
      case 'price-desc': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'year-desc':  result = [...result].sort((a, b) => b.year - a.year); break;
      case 'hp-desc':    result = [...result].sort((a, b) => b.hp - a.hp); break;
      default: break;
    }

    return result;
  }, [cars, search, fuel, sort, activeMake]);

  return (
    <>
      <Navbar totalCars={cars.length} />

      <main>
        <Hero />

        {loading ? (
          <Loader />
        ) : (
          <>
            <StatsBar cars={filteredCars} />
            <Filters
              search={search} onSearch={setSearch}
              fuel={fuel} onFuel={setFuel}
              sort={sort} onSort={setSort}
              activeMake={activeMake} onMake={setActiveMake}
              makes={makes}
            />
            <CarGrid cars={filteredCars} onSelect={setSelectedCar} />
          </>
        )}
      </main>

      {selectedCar && (
        <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </>
  );
}
