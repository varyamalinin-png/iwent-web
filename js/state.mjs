import { starterPlants } from './data.mjs';

export const defaults = { cart: {}, plants: starterPlants, filters: {} };
const key = 'greennest-session';

function read() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    return { ...defaults, ...saved };
  } catch {
    return { ...defaults };
  }
}

export const state = read();

export function update(section, value) {
  state[section] = value;
  try {
    sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    // The current page remains usable if session storage is disabled.
  }
}
