async function request(path, options) {
  const response = await fetch('/api/plants' + path, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || 'The garden API is unavailable. Try again.');
  return data;
}

export const listPlants = signal => request('', { signal });

export const createPlant = plant => request('', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(plant),
});

export const waterPlant = id => request('/' + encodeURIComponent(id), { method: 'PATCH' });
