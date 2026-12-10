import { matchingSeeds, money, quantity, seeds } from './data.mjs';
import { state, update } from './state.mjs';

export function initCatalog(form) {
  const grid = document.querySelector('.product-grid');
  const template = document.querySelector('#seed-card');
  const status = document.querySelector('#catalog-status');
  const fields = [...form.querySelectorAll('[data-filter]')];
  for (const field of fields) {
    const saved = state.filters[field.dataset.filter];
    if (saved === undefined) continue;
    if (field.type === 'checkbox') field.checked = saved;
    else field.value = saved;
  }

  function render() {
    const filter = Object.fromEntries(fields.map(field => [
      field.dataset.filter, field.type === 'checkbox' ? field.checked : field.value,
    ]));
    update('filters', filter);
    form.querySelector('output').textContent = '$0.00 – ' + money(filter.price * 100);
    const results = matchingSeeds(filter);

    grid.replaceChildren(...results.map(seed => {
      const row = template.content.firstElementChild.cloneNode(true);
      row.dataset.seed = seed.id;
      const image = row.querySelector('img');
      image.src = 'img/' + seed.image;
      for (const key of ['name', 'description', 'category', 'difficulty']) {
        row.querySelector(`[data-value="${key}"]`).textContent = seed[key];
      }
      row.querySelector('[data-value="price"]').textContent = money(seed.price);
      row.querySelector('[data-value="heirloom"]').hidden = !seed.heirloom;
      return row;
    }));
    status.textContent = results.length ? `${results.length} seed varieties found.` : 'No seeds match your filters.';
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  grid.addEventListener('change', event => {
    if (event.target.matches('.quantity__input')) event.target.value = quantity(event.target.value);
  });
  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const row = button.closest('[data-seed]');
    const input = row.querySelector('input');
    const count = quantity(input.value);
    const { action } = button.dataset;
    if (action !== 'add') {
      input.value = quantity(count + Number(action));
      return;
    }
    const seed = seeds.find(item => item.id === row.dataset.seed);
    update('cart', { ...state.cart, [seed.id]: quantity((state.cart[seed.id] || 0) + count) });
    status.textContent = `${seed.name} added. ${state.cart[seed.id]} in your basket.`;
  });
  render();
}
