import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { queryProductsV1 } from '../catalog-core.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const exportCatalogV1 = async ({
  pageSize = 100,
  includeHiddenProducts = true,
  outputFile = path.resolve(__dirname, '../../../data/snapshots/catalog/latest.json')
} = {}) => {
  if (pageSize > 100) {
    throw new Error('pageSize cannot be greater than 100 for Wix Catalog V1');
  }

  let offset = 0;
  let totalResults = null;
  const products = [];

  while (totalResults === null || offset < totalResults) {
    const page = await queryProductsV1({ limit: pageSize, offset, includeHiddenProducts });
    const pageItems = page.products ?? [];
    const itemsInPage = page.metadata?.items ?? pageItems.length;

    products.push(...pageItems);
    totalResults = page.totalResults ?? products.length;
    offset += itemsInPage;

    if (itemsInPage === 0) {
      break;
    }
  }

  const payload = {
    exportedAt: new Date().toISOString(),
    catalogVersion: 'V1_CATALOG',
    includeHiddenProducts,
    totalResults,
    count: products.length,
    products
  };

  await fs.mkdir(path.dirname(outputFile), { recursive: true });
  await fs.writeFile(outputFile, JSON.stringify(payload, null, 2), 'utf8');

  return { outputFile, includeHiddenProducts, totalResults, count: products.length };
};

const main = async () => {
  const result = await exportCatalogV1();
  console.log('=== CATALOG V1 EXPORT ===');
  console.log(`outputFile=${result.outputFile}`);
  console.log(`includeHiddenProducts=${result.includeHiddenProducts}`);
  console.log(`totalResults=${result.totalResults}`);
  console.log(`count=${result.count}`);
};

main().catch((error) => {
  console.error('CATALOG_V1_EXPORT_FAILED');
  console.error(error.message);
  process.exit(1);
});

export { exportCatalogV1 };
