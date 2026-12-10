import Link from 'next/link';
import { asset, Layout } from './Layout';
import styles from '../styles/Garden.module.css';

const tips = [
  ['tip-water.jpg', 'Water the soil', 'Water at the base of the plant in the morning. Check the soil first and record when you watered.'],
  ['tip-compost.jpg', 'Compost scraps', 'Layer food scraps with dry leaves to create a soil amendment for future seasons.'],
  ['tip-pollinator.jpg', 'Make room for pollinators', 'Grow plants with different flowering periods so bees can find food across the season.'],
];

export function Home() {
  return (
    <Layout title="Home">
      <section className={styles.hero}>
        <h1>Grow your garden with nature’s wisdom</h1>
        <p>Find seeds for the next season and keep track of the plants you’re growing today.</p>
        <div className={styles.actions}><Link className={styles.button} href="/seeds">Browse seeds</Link><Link href="/tracker">Open plant tracker</Link></div>
      </section>
      <section aria-labelledby="tips"><h2 id="tips">Sustainable Gardening Tips</h2><p>Simple ways to water, compost and support pollinators.</p><Link href="/care">Read the care guide</Link></section>
    </Layout>
  );
}

export function Care() {
  return (
    <Layout title="Care Guide">
      <h1>Care Guide</h1>
      <div className={styles.grid}>{tips.map(([image, title, description]) => (
        <article className={styles.card} key={title}>
          <img className={styles.cover} src={asset(image)} alt="" />
          <div className={styles.cardBody}><h2>{title}</h2><p>{description}</p></div>
        </article>
      ))}</div>
    </Layout>
  );
}
