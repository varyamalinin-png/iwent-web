import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { createContext, useContext, useEffect, useState } from 'react';
import { initialGarden, loadGarden, saveGarden } from '../js/storage.mjs';
import styles from '../styles/Garden.module.css';

const GardenContext = createContext();
export const useGarden = () => useContext(GardenContext);
export const asset = name => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/img/${name}`;

export function GardenProvider({ children }) {
  const [garden, setGarden] = useState(initialGarden);
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState('');

  useEffect(() => {
    try {
      setGarden(loadGarden());
    } catch {
      setWarning('Saved garden data could not be read. Showing the starter garden.');
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      saveGarden(garden);
    } catch {
      setWarning('The browser cannot save your changes. Keep this tab open to retain them.');
    }
  }, [garden, ready]);

  function update(section, apply) {
    setGarden(previous => ({ ...previous, [section]: apply(previous[section]) }));
  }

  return <GardenContext.Provider value={{ garden, update, warning }}>{children}</GardenContext.Provider>;
}

const navigation = [['/', 'Home'], ['/seeds', 'Seeds'], ['/tracker', 'Plant Tracker'], ['/care', 'Care Guide'], ['/basket', 'Basket']];

export function Layout({ title, children }) {
  const { pathname } = useRouter();
  const { garden, warning } = useGarden();
  const count = Object.values(garden.cart).reduce((sum, item) => sum + Number(item), 0);
  return (
    <>
      <Head><title>{title} — GreenNest</title><meta name="viewport" content="width=device-width, initial-scale=1" /></Head>
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link className={styles.logo} href="/"><img src={asset('icon-leaf.png')} alt="" width="34" height="34" /> GreenNest</Link>
          <nav className={styles.nav} aria-label="Main navigation">
            {navigation.map(([href, label]) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
                {label}{href === '/basket' && count > 0 ? ` (${count})` : ''}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.main} id="content" tabIndex={-1}>
        {warning && <p className={styles.notice} role="status">{warning}</p>}
        {children}
      </main>
      <footer className={styles.footer}>GreenNest · Sustainable gardening</footer>
    </>
  );
}
