import { GardenProvider } from '../components/Layout';
import '../styles/global.css';

export default function App({ Component, pageProps }) {
  return <GardenProvider><Component {...pageProps} /></GardenProvider>;
}
