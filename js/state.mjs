import { starterPlants } from './data.mjs';

export const defaults = { cart: {}, plants: starterPlants, filters: {} };
const key = 'greennest-garden-v1';

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return {
      cart: saved?.cart && typeof saved.cart === 'object' && !Array.isArray(saved.cart) ? saved.cart : defaults.cart,
      plants: Array.isArray(saved?.plants) ? saved.plants : defaults.plants,
      filters: saved?.filters && typeof saved.filters === 'object' ? saved.filters : defaults.filters,
    };
  } catch {
    return { ...defaults };
  }
}

export const state = read();

export function update(section, value) {
  state[section] = value;
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
