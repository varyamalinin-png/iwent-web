import { initCatalog } from './catalog.mjs';
import { initBasket, initPlantForm, initTracker } from './garden.mjs';

for (const [selector, init] of [
  ['.catalog-filters', initCatalog],
  ['#basket-lines', initBasket],
  ['.plant-grid', initTracker],
  ['#plant-form', initPlantForm],
]) {
  const element = document.querySelector(selector);
  if (element) init(element);
}
