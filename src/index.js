import { getAllProductsV1 } from './domains/catalog/catalog-core.js';
import fs from 'fs/promises';

console.log('Wix Agent starting...');

async function writeSnapshot(data, path) {
  await fs.writeFile(path, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`Snapshot saved to ${path}`);
}

(async () => {
  try {
    console.log('Fetching full catalog...');
    const catalog = await getAllProductsV1();
    console.log('Full catalog fetched:', catalog.items.length, 'items');

    const snapshotPath = './src/data/snapshots/catalog/latest.json';
    await writeSnapshot(catalog, snapshotPath);
  } catch (error) {
    console.error('Catalog error:', error.response?.data || error.message);
  }
})();
