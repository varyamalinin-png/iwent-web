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
      <section className={styles.homeHero}>
        <div className={styles.heroCopy}>
        <h1>Grow your garden with nature’s wisdom</h1>
        <p>Find seeds for the next season and keep track of the plants you’re growing today.</p>
        <div className={styles.actions}><Link className={styles.button} href="/seeds">Browse seeds</Link><Link href="/tracker">Open plant tracker</Link></div>
        </div>
        <img className={styles.heroPhoto} src={asset('service-garden.jpg')} alt="" />
      </section>
      <section className={styles.homeTips} aria-labelledby="tips">
        <header><h2 id="tips">Sustainable Gardening Tips</h2><Link href="/care">View care guide →</Link></header>
        <div className={styles.tipGrid}>{tips.map(([image, title, description]) => (
          <article key={title}><img src={asset(image)} alt="" /><h3>{title}</h3><p>{description}</p></article>
        ))}</div>
      </section>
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
