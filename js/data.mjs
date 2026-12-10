export const seeds = [
  { id: 'tomato', name: 'Organic Tomato', price: 399, category: 'Vegetables', difficulty: 'Easy', organic: true, heirloom: true, image: 'seed-tomato.jpg', description: 'Sweet and juicy heirloom tomatoes, perfect for salads and sauces.' },
  { id: 'basil', name: 'Basil', price: 299, category: 'Herbs', difficulty: 'Easy', organic: true, heirloom: false, image: 'seed-basil.jpg', description: 'Fragrant herb that complements many dishes.' },
];

export const starterPlants = [
  { id: 'tomato-tom', name: 'Tomato Tom', species: 'Cherry Tomato', notes: 'Added support stakes.', image: 'img/plant-tomato.jpg', watered: null },
  { id: 'basil-betty', name: 'Basil Betty', species: 'Sweet Basil', notes: 'Place by a sunny window.', image: 'img/seed-basil.jpg', watered: null },
];

export const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export const quantity = value => Math.max(1, Math.min(99, Math.trunc(Number(value)) || 1));

export function matchingSeeds({ search = '', category = '', difficulty = '', price = 10, organic = false, heirloom = false }) {
  const needle = search.trim().toLowerCase();
  return seeds.filter(seed =>
    `${seed.name} ${seed.description}`.toLowerCase().includes(needle)
    && (!category || seed.category === category)
    && (!difficulty || seed.difficulty === difficulty)
    && seed.price <= price * 100
    && (!organic || seed.organic)
    && (!heirloom || seed.heirloom)
  );
}

export function imageUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}
