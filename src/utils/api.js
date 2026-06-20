const BASE_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles';

export async function fetchMakes() {
  const res = await fetch(`${BASE_URL}/getallmakes?format=json`);
  const data = await res.json();
  return data.Results || [];
}

export async function fetchModelsByMakeYear(make, year) {
  const res = await fetch(
    `${BASE_URL}/getmodelsformakeyear/make/${make}/modelyear/${year}?format=json`
  );
  const data = await res.json();
  return (data.Results || []).map((r) => r.Model_Name).filter(Boolean);
}

export async function fetchVehicleTypes(make) {
  const res = await fetch(
    `${BASE_URL}/GetVehicleTypesForMake/${make}?format=json`
  );
  const data = await res.json();
  return (data.Results || []).map((r) => r.VehicleTypeName).filter(Boolean);
}
