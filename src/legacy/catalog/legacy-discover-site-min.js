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

const response = await axios({
  method: 'post',
  url: 'https://www.wixapis.com/sites/v1/sites/query',
  headers: {
    Authorization: token,
    'wix-account-id': accountId,
    'Content-Type': 'application/json',
  },
   {},
  validateStatus: () => true,
});

console.log(`STATUS: ${response.status}`);
console.log(JSON.stringify(response.data, null, 2));
await fs.writeFile('./wix-sites-discovery.json', JSON.stringify({ status: response.status,  response.data }, null, 2));
console.log('Saved response to wix-sites-discovery.json');
