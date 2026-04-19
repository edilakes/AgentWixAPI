import { detectCatalogVersion, queryProducts, getAllProductsV1 } from './catalog-core.js';

const main = async () => {
  const catalogVersion = await detectCatalogVersion();
  console.log('=== CATALOG CORE DEMO ===');
  console.log(`catalogVersion=${catalogVersion}`);

  const firstPage = await queryProducts({ limit: 20, offset: 0 });
  console.log(`firstPageCount=${firstPage.data.products?.length ?? 0}`);
  console.log(`firstPageTotal=${firstPage.data.totalResults ?? 'n/a'}`);

  if (catalogVersion === 'V1_CATALOG') {
    const fullCatalog = await getAllProductsV1({ pageSize: 50 });
    console.log(`allProducts=${fullCatalog.items.length}`);
  }
};

main().catch((error) => {
  console.error('CATALOG_CORE_DEMO_FAILED');
  console.error(error.message);
  process.exit(1);
});
