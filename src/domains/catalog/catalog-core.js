import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const token = process.env.wixapi;
const siteId = process.env.WIX_SITE_ID || '9f84a120-97e7-4bed-8015-cfe006d50209';

if (!token) {
  throw new Error('Missing wixapi in .env');
}

const headers = {
  Authorization: token,
  'wix-site-id': siteId,
  'Content-Type': 'application/json'
};

export async function queryProductsV1({ limit = 100, offset = 0, includeHiddenProducts = true } = {}) {
  const response = await axios.post(
    'https://www.wixapis.com/stores-reader/v1/products/query',
    {
      query: {
        paging: { limit, offset }
      },
      includeVariants: true,
      includeHiddenProducts
    },
    { headers }
  );

  return response.data;
}

export async function getCatalogSample() {
  return queryProductsV1({ limit: 5, offset: 0, includeHiddenProducts: true });
}

export async function getAllProductsV1({ includeHiddenProducts = true } = {}) {
  let offset = 0;
  const limit = 100;
  const items = [];
  let totalResults = null;

  while (true) {
    const page = await queryProductsV1({ limit, offset, includeHiddenProducts });
    const pageItems = page.products ?? [];

    if (!pageItems.length) break;

    items.push(...pageItems);
    totalResults = page.totalResults ?? totalResults ?? items.length;
    offset += pageItems.length;

    if (totalResults !== null && items.length >= totalResults) break;
  }

  return {
    catalogVersion: 'V1_CATALOG',
    includeHiddenProducts,
    totalResults: totalResults ?? items.length,
    items
  };
}
