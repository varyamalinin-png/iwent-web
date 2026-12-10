import { starterPlants } from './data.mjs';

export const initialGarden = { cart: {}, plants: starterPlants, filters: {} };
const key = 'greennest-garden-v1';

export function loadGarden() {
  const saved = JSON.parse(localStorage.getItem(key));
  return {
    cart: saved?.cart && typeof saved.cart === 'object' && !Array.isArray(saved.cart) ? saved.cart : {},
    plants: Array.isArray(saved?.plants) ? saved.plants : starterPlants,
    filters: saved?.filters && typeof saved.filters === 'object' ? saved.filters : {},
  };
}

export function saveGarden(garden) {
  localStorage.setItem(key, JSON.stringify(garden));
}
