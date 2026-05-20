const BASE_URL = 'http://localhost:5150';

export const getCities = async () => {
  const response = await fetch(`${BASE_URL}/cities`);
  if (!response.ok) throw new Error('Failed to fetch cities');
  return response.json();
};

export const getCity = async (id) => {
  const response = await fetch(`${BASE_URL}/cities/${id}`);
  if (!response.ok) throw new Error('Failed to fetch city');
  return response.json();
};

export const createCity = async (city) => {
  const response = await fetch(`${BASE_URL}/cities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(city),
  });
  if (!response.ok) throw new Error('Failed to create city');
  return response.json().catch(() => ({}));
};

export const updateCity = async (id, city) => {
  const response = await fetch(`${BASE_URL}/cities/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(city),
  });
  if (!response.ok) throw new Error('Failed to update city');
  return response.json().catch(() => ({}));
};

export const deleteCity = async (id) => {
  const response = await fetch(`${BASE_URL}/cities/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete city');
  return response.json().catch(() => ({}));
};
