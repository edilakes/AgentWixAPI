import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const token = process.env.wixapi;
const siteId = '9f84a120-97e7-4bed-8015-cfe006d50209';

if (!token || !siteId) {
  console.error('Missing wixapi or wix-site-id data');
  process.exit(1);
}

// Catalog V1 site: use stores-reader/v1/products/query
// Docs: https://dev.wix.com/docs/api-reference/business-solutions/stores/catalog-v1/catalog/query-products
axios.post(
  'https://www.wixapis.com/stores-reader/v1/products/query',
  {
    query: {
      paging: {
        limit: 20
      }
    }
  },
  {
    headers: {
      Authorization: token,
      'wix-site-id': siteId,
      'Content-Type': 'application/json'
    },
    validateStatus: (status) => status < 500
  }
).then((response) => {
  console.log('=== QUERY PRODUCTS V1 ===');
  console.log(`STATUS ${response.status}`);
  console.log(JSON.stringify(response.data, null, 2));

  if (response.status === 403) {
    console.log('⚠️  403: Permission Denied - check API key permissions and site ownership');
  }

  if (response.status === 428) {
    console.log('⚠️  428: Wrong catalog version or incompatible endpoint');
  }
}).catch((error) => {
  if (error.response) {
    console.log('=== ERROR RESPONSE ===');
    console.log(`STATUS ${error.response.status}`);
    console.log(JSON.stringify(error.response.data, null, 2));
  } else if (error.request) {
    console.log('=== NETWORK ERROR ===');
    console.log('Request made but no response received:', error.message);
  } else {
    console.error('REQUEST FAILED');
    console.error(error.message);
  }
  process.exit(1);
});
