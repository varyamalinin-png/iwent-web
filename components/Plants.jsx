import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { imageUrl } from '../js/data.mjs';
import { asset, Layout, useGarden } from './Layout';
import styles from '../styles/Garden.module.css';

export function Tracker() {
  const { garden, update } = useGarden();
  const [message, setMessage] = useState('');
  return (
    <Layout title="Plant Tracker">
      <div className={styles.heading}><h1>Plant Tracker</h1><Link className={styles.button} href="/add-plant">Add new plant</Link></div>
      <p role="status">{message}</p>
      {garden.plants.length === 0 && <p>Your tracker is empty. Add your first plant to start logging care.</p>}
      <div className={styles.grid}>
        {garden.plants.map(plant => (
          <article className={styles.card} key={plant.id}>
            <img className={styles.cover} src={plant.image?.startsWith('img/') ? asset(plant.image.slice(4)) : plant.image || asset('feature-tracker.png')} alt="" />
            <div className={styles.cardBody}>
              <h2>{plant.name}</h2>
              <p>{plant.species}</p>
              {plant.notes && <p>{plant.notes}</p>}
              <p>{plant.watered ? `Last watered: ${new Date(plant.watered).toLocaleDateString('en-US')}` : 'Watering has not been logged.'}</p>
              <button type="button" onClick={() => {
                const watered = new Date().toISOString();
                update('plants', plants => plants.map(item => item.id === plant.id ? { ...item, watered } : item));
                setMessage(`Watering logged for ${plant.name}.`);
              }}>Log watering</button>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}

export function AddPlant() {
  const router = useRouter();
  const { update } = useGarden();
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const name = data.name.trim();
    const species = data.species.trim();
    const image = imageUrl(data.image.trim());
    if (!name || !species || (data.image.trim() && !image)) {
      setError('Enter a plant name and species, and use an HTTP or HTTPS image URL.');
      return;
    }
    const plant = { id: crypto.randomUUID(), name, species, image, notes: data.notes.trim(), watered: null };
    update('plants', plants => [...plants, plant]);
    router.push('/tracker');
  }

  return (
    <Layout title="Add New Plant">
      <h1>Add New Plant</h1>
      <form className={styles.form} onSubmit={submit}>
        <label>Plant name<input name="name" required maxLength={80} /></label>
        <label>Species<input name="species" required maxLength={80} /></label>
        <label>Image URL (optional)<input name="image" type="url" maxLength={300} /></label>
        <label>Notes (optional)<textarea name="notes" maxLength={300} rows={4} /></label>
        {error && <p role="alert">{error}</p>}
        <div className={styles.actions}><button type="submit">Add plant</button><Link href="/tracker">Cancel</Link></div>
      </form>
    </Layout>
  );
}
