// MIGRATED FROM src/query-sites-direct.js
// Legacy script for account-level sites discovery
// Status: functional for site-list/v2/sites/query
// Next: abstract into domain/sites module with proper context handling

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const token = process.env.wixapi;
const accountId = process.env['wix-account-id'];

if (!token || !accountId) {
  console.error('Missing wixapi or wix-account-id in .env');
  process.exit(1);
}

axios.post(
  'https://www.wixapis.com/site-list/v2/sites/query',
  {},
  {
    headers: {
      Authorization: token,
      'wix-account-id': accountId,
      'Content-Type': 'application/json'
    },
    validateStatus: () => true
  }
).then((response) => {
  console.log('STATUS', response.status);
  console.log(JSON.stringify(response.data, null, 2));
}).catch((error) => {
  console.error('REQUEST_FAILED');
  console.error(error.message);
  process.exit(1);
});

// TODO: migrate to core/http and core/auth
// TODO: extract account context
// TODO: add error typing and retry logic
