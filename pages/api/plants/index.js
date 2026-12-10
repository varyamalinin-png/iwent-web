import { randomUUID } from 'node:crypto';
import { imageUrl } from '../../../js/data.mjs';
import { changeGarden, gardenSession, readGarden } from '../../../server/garden-store.mjs';

export const config = { api: { bodyParser: { sizeLimit: '8kb' } } };

function text(value, limit, required = false) {
  if (typeof value !== 'string') return required ? null : '';
  const result = value.trim();
  return result.length > limit || (required && !result) ? null : result;
}

export default async function plants(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const session = gardenSession(req, res);
  try {
    if (req.method === 'GET') return res.status(200).json({ plants: await readGarden(session) });

    const input = req.body || {};
    const name = text(input.name, 80, true);
    const species = text(input.species, 80, true);
    const notes = text(input.notes, 300);
    const image = text(input.image, 300);
    if (!name || !species || notes === null || image === null || (image && !imageUrl(image))) {
      return res.status(400).json({ error: 'Enter a plant name and species, and use an HTTP or HTTPS image URL.' });
    }

    const currentPlant = { id: randomUUID(), name, species, notes, image: imageUrl(image), watered: null };
    const next = await changeGarden(session, items => items.length < 100 ? [...items, currentPlant] : null);
    if (!next) return res.status(409).json({ error: 'The tracker can hold up to 100 plants.' });
    return res.status(201).json({ plant: currentPlant });
  } catch {
    return res.status(500).json({ error: 'The tracker could not save or load your plants.' });
  }
}
