import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { starterPlants } from '../js/data.mjs';

const directory = process.env.GARDEN_DATA_DIR || join(process.cwd(), 'data');
let pending = Promise.resolve();
const cookieName = 'greennest_session';

export function gardenSession(req, res) {
  const existing = req.cookies[cookieName];
  if (/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(existing || '')) return existing;
  const id = randomUUID();
  const secure = req.headers['x-forwarded-proto'] === 'https' || req.socket.encrypted;
  res.setHeader('Set-Cookie', `${cookieName}=${id}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${secure ? '; Secure' : ''}`);
  return id;
}

async function read(id) {
  try {
    return JSON.parse(await readFile(join(directory, id + '.json'), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return starterPlants;
    throw error;
  }
}

export function readGarden(id) {
  return read(id);
}

export function changeGarden(id, change) {
  const operation = pending.then(async () => {
    const current = await read(id);
    const next = change(current);
    if (!next) return null;
    await mkdir(directory, { recursive: true, mode: 0o700 });
    const output = join(directory, id + '.json');
    const temporary = output + '.tmp';
    await writeFile(temporary, JSON.stringify(next), { mode: 0o600 });
    await rename(temporary, output);
    return next;
  });
  pending = operation.catch(() => {});
  return operation;
}
