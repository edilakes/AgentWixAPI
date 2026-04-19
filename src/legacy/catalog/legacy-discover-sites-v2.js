import axios from 'axios';
import dotenv from 'dotenv';
import fs from 'fs/promises';

dotenv.config();

const token = process.env.wixapi;
const accountId = process.env['wix-account-id'];

if (!token || !accountId) {
  console.error('Missing wixapi or wix-account-id in .env');
  process.exit(1);
}

const headers = {
  Authorization: token,
  'wix-account-id': accountId,
  'Content-Type': 'application/json',
};

const candidates = [
  {
    name: 'sites-v1-query',
    method: 'post',
    url: 'https://www.wixapis.com/sites/v1/sites/query',
    body: {},
  },
  {
    name: 'site-properties-v4-query',
    method: 'post',
    url: 'https://www.wixapis.com/site-properties/v4/properties/query',
    body: {},
  },
];

async function main() {
  const results = [];

  for (const candidate of candidates) {
    try {
      const response = await axios({
        method: candidate.method,
        url: candidate.url,
        headers,
         candidate.body,
        validateStatus: () => true,
      });

      const entry = {
        name: candidate.name,
        url: candidate.url,
        status: response.status,
         response.data,
      };

      results.push(entry);

      console.log(`\n=== ${candidate.name} ===`);
      console.log(`STATUS: ${response.status}`);
      console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
      const entry = {
        name: candidate.name,
        url: candidate.url,
        requestFailed: true,
        message: error.message,
      };

      results.push(entry);

      console.log(`\n=== ${candidate.name} ===`);
      console.log('REQUEST_FAILED');
      console.log(error.message);
    }
  }

  await fs.writeFile('./wix-sites-discovery.json', JSON.stringify(results, null, 2));
  console.log('\nSaved response to wix-sites-discovery.json');
}

main();
