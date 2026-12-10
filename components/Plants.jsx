import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { imageUrl } from '../js/data.mjs';
import { createPlant, listPlants, waterPlant } from '../js/plants-api.mjs';
import { asset, Layout } from './Layout';
import styles from '../styles/Garden.module.css';

export function Tracker() {
  const [plants, setPlants] = useState([]);
  const [message, setMessage] = useState('Loading plants…');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    listPlants(controller.signal).then(result => {
      setPlants(result.plants);
      setMessage(result.plants.length ? '' : 'Your tracker is empty.');
    }).catch(problem => {
      if (problem.name !== 'AbortError') {
        setError(problem.message);
        setMessage('');
      }
    });
    return () => controller.abort();
  }, [reload]);

  async function water(plant) {
    setBusy(plant.id);
    setError('');
    try {
      const result = await waterPlant(plant.id);
      setPlants(previous => previous.map(item => item.id === plant.id ? result.plant : item));
      setMessage(`Watering logged for ${plant.name}.`);
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy('');
    }
  }

  return (
    <Layout title="Plant Tracker">
      <div className={styles.heading}><h1>Plant Tracker</h1><Link className={styles.button} href="/add-plant">Add new plant</Link></div>
      <p role="status">{message}</p>
      {error && <div role="alert"><p>{error}</p><button type="button" onClick={() => {
        setError('');
        setMessage('Loading plants…');
        setReload(value => value + 1);
      }}>Reload plants</button></div>}
      <div className={styles.grid}>
        {plants.map(plant => (
          <article className={styles.card} key={plant.id}>
            <img className={styles.cover} src={plant.image?.startsWith('img/') ? asset(plant.image.slice(4)) : plant.image || asset('feature-tracker.png')} alt="" />
            <div className={styles.cardBody}>
              <h2>{plant.name}</h2>
              <p>{plant.species}</p>
              {plant.notes && <p>{plant.notes}</p>}
              <p>{plant.watered ? `Last watered: ${new Date(plant.watered).toLocaleDateString('en-US')}` : 'Watering has not been logged.'}</p>
              <button type="button" disabled={Boolean(busy)} onClick={() => water(plant)}>{busy === plant.id ? 'Saving…' : 'Log watering'}</button>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}

export function AddPlant() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const name = data.name.trim();
    const species = data.species.trim();
    const image = imageUrl(data.image.trim());
    if (!name || !species || (data.image.trim() && !image)) {
      setError('Enter a plant name and species, and use an HTTP or HTTPS image URL.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await createPlant({ name, species, image, notes: data.notes.trim() });
      await router.push('/tracker');
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy(false);
    }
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
        <div className={styles.actions}><button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Add plant'}</button><Link href="/tracker">Cancel</Link></div>
      </form>
    </Layout>
  );
}
