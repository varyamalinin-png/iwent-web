import { imageUrl, money, quantity, seeds } from './data.mjs';
import { state, update } from './state.mjs';

function node(tag, value = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = value;
  element.className = className;
  return element;
}

function action(label, className = 'button button--outline-dark') {
  const button = node('button', label, className);
  button.type = 'button';
  return button;
}

export function initBasket(basket) {
  function render() {
    const lines = seeds.filter(seed => state.cart[seed.id]);
    basket.hidden = lines.length === 0;
    document.querySelector('.empty-state').hidden = lines.length > 0;
    const list = basket.querySelector('ul');
    let subtotal = 0;
    list.replaceChildren(...lines.map(seed => {
      const row = node('li');
      const count = state.cart[seed.id];
      subtotal += seed.price * count;
      const label = node('label', `${seed.name} · ${money(seed.price)} each`);
      const input = node('input', '', 'form__input');
      input.type = 'number';
      input.min = 1;
      input.max = 99;
      input.value = count;
      input.addEventListener('change', () => {
        update('cart', { ...state.cart, [seed.id]: quantity(input.value) });
        render();
        document.getElementById(input.id)?.focus();
      });
      input.id = `count-${seed.id}`;
      const remove = action('Remove');
      remove.setAttribute('aria-label', `Remove ${seed.name}`);
      remove.addEventListener('click', () => {
        const { [seed.id]: removed, ...remaining } = state.cart;
        update('cart', remaining);
        render();
        (list.querySelector('input') || document.querySelector('.empty-state a')).focus();
      });
      label.append(input);
      row.append(label, remove);
      return row;
    }));
    basket.querySelector('output').textContent = `Subtotal: ${money(subtotal)}`;
  }
  render();
}

export function initTracker(grid) {
  const status = document.querySelector('#tracker-status');
  function render() {
    grid.replaceChildren(...state.plants.map(plant => {
      const row = node('li');
      const card = node('article', '', 'plant-card');
      const image = node('img', '', 'plant-card__image');
      image.src = plant.image || 'img/feature-tracker.png';
      image.alt = '';
      image.addEventListener('error', () => { image.src = 'img/feature-tracker.png'; }, { once: true });
      const body = node('div', '', 'plant-card__body');
      const watered = node('p', plant.watered ? `Last watered: ${new Date(plant.watered).toLocaleDateString('en-US')}` : 'Watering has not been logged.');
      const button = action('Log watering', 'button button--water');
      button.addEventListener('click', () => {
        const now = new Date();
        update('plants', state.plants.map(item => item.id === plant.id ? { ...item, watered: now.toISOString() } : item));
        watered.textContent = `Last watered: ${now.toLocaleDateString('en-US')}`;
        status.textContent = `Watering logged for ${plant.name}.`;
      });
      body.append(node('h2', plant.name), node('p', plant.species), watered, node('p', plant.notes), button);
      card.append(image, body);
      row.append(card);
      return row;
    }));
  }
  render();
}

export function initPlantForm(form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(form);
    const name = values.get('name').trim();
    const species = values.get('species').trim();
    const image = values.get('image').trim();
    const status = document.querySelector('#plant-status');
    if (!name || !species || (image && !imageUrl(image))) {
      status.textContent = 'Enter a plant name and species, and use an HTTP or HTTPS image URL.';
      return;
    }
    const saved = update('plants', [...state.plants, {
      id: crypto.randomUUID(), name, species, image: imageUrl(image), notes: values.get('notes').trim(), watered: null,
    }]);
    if (saved) location.assign('plant-tracker.html');
    else status.textContent = 'Browser storage is unavailable. Enable storage before leaving this form.';
  });
}
