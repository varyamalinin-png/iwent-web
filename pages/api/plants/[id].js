import { changeGarden, gardenSession } from '../../../server/garden-store.mjs';

export default async function plant(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'PATCH') {
    res.setHeader('Allow', 'PATCH');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const session = gardenSession(req, res);
  const watered = new Date().toISOString();
  try {
    const next = await changeGarden(session, items => {
      if (!items.some(item => item.id === req.query.id)) return null;
      return items.map(item => item.id === req.query.id ? { ...item, watered } : item);
    });
    if (!next) return res.status(404).json({ error: 'Plant not found.' });
    return res.status(200).json({ plant: next.find(item => item.id === req.query.id) });
  } catch {
    return res.status(500).json({ error: 'Watering could not be saved.' });
  }
}
