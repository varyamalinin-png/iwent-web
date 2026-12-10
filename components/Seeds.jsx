import Link from 'next/link';
import { useState } from 'react';
import { matchingSeeds, money, quantity, seeds } from '../js/data.mjs';
import { asset, Layout, useGarden } from './Layout';
import styles from '../styles/Garden.module.css';

function SeedCard({ seed, onAdd }) {
  const [count, setCount] = useState(1);
  return (
    <article className={styles.card}>
      <img className={styles.cover} src={asset(seed.image)} alt="" />
      <div className={styles.cardBody}>
        <p className={styles.tag}>{seed.category} · {seed.difficulty}</p>
        <h2>{seed.name}</h2>
        <p>{seed.description}</p>
        <p><strong>{money(seed.price)}</strong></p>
        <div className={styles.actions}>
          <label>Quantity <input type="number" min="1" max="99" value={count} onChange={event => setCount(event.target.value)} onBlur={() => setCount(quantity(count))} /></label>
          <button type="button" onClick={() => onAdd(seed, quantity(count))}>Add to basket</button>
        </div>
      </div>
    </article>
  );
}

export function Catalog() {
  const { garden, update } = useGarden();
  const [message, setMessage] = useState('');
  const filters = garden.filters;
  const results = matchingSeeds(filters);
  const change = (field, value) => update('filters', current => ({ ...current, [field]: value }));

  return (
    <Layout title="Seed Catalog">
      <h1>Seed Catalog</h1>
      <form className={styles.filters} onSubmit={event => event.preventDefault()}>
        <label>Search seeds<input type="search" value={filters.search || ''} onChange={event => change('search', event.target.value)} /></label>
        <label>Category<select value={filters.category || ''} onChange={event => change('category', event.target.value)}>
          <option value="">All categories</option><option>Vegetables</option><option>Herbs</option><option>Flowers</option>
        </select></label>
        <label>Max price · {money((filters.price ?? 10) * 100)}<input type="range" min="0" max="10" value={filters.price ?? 10} onChange={event => change('price', Number(event.target.value))} /></label>
        <label className={styles.check}><input type="checkbox" checked={filters.heirloom || false} onChange={event => change('heirloom', event.target.checked)} /> Heirloom only</label>
      </form>
      <p role="status">{message || (results.length ? `${results.length} seed varieties found.` : 'No seeds match your filters.')}</p>
      <div className={styles.grid}>{results.map(seed => <SeedCard key={seed.id} seed={seed} onAdd={(item, count) => {
        update('cart', cart => ({ ...cart, [item.id]: quantity((cart[item.id] || 0) + count) }));
        setMessage(`${count} × ${item.name} added to your basket.`);
      }} />)}</div>
    </Layout>
  );
}

export function Basket() {
  const { garden, update } = useGarden();
  const items = seeds.filter(seed => garden.cart[seed.id]);
  const total = items.reduce((sum, seed) => sum + seed.price * garden.cart[seed.id], 0);
  return (
    <Layout title="Your Garden Basket">
      <h1>Your Garden Basket</h1>
      {items.length ? (
        <section className={styles.panel} aria-label="Basket contents">
          <ul className={styles.basket}>
            {items.map(seed => (
              <li key={seed.id}>
                <span>{seed.name} · {money(seed.price)} each</span>
                <label>Quantity<select value={garden.cart[seed.id]} onChange={event => {
                  const value = Number(event.target.value);
                  update('cart', cart => ({ ...cart, [seed.id]: value }));
                }}>{Array.from({ length: 99 }, (_, index) => <option key={index}>{index + 1}</option>)}</select></label>
                <button type="button" aria-label={`Remove ${seed.name}`} onClick={() => update('cart', cart => {
                  const { [seed.id]: removed, ...remaining } = cart;
                  return remaining;
                })}>Remove</button>
              </li>
            ))}
          </ul>
          <output aria-live="polite">Subtotal: {money(total)}</output>
        </section>
      ) : <p>Your basket is empty. <Link href="/seeds">Browse seeds</Link>.</p>}
    </Layout>
  );
}
