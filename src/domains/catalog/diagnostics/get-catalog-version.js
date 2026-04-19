import axios from 'axios';
import dotenv from 'dotenv';

// Improved logging and error handling for API key troubleshooting

dotenv.config();

const token = process.env.wixapi;
const accountId = process.env['wix-account-id'];
const siteId = '9f84a120-97e7-4bed-8015-cfe006d50209';

if (!token || !siteId) {
  console.error('Missing wixapi or wix-site-id data');
  process.exit(1);
}

// Test whether current API key actually has Stores permissions
// Stores methods are site-level by default, so use wix-site-id instead of wix-account-id.
// https://dev.wix.com/docs/api-reference/articles/authentication/about-api-keys

axios.get('https://www.wixapis.com/stores/v3/provision/version', {
  headers: {
    Authorization: token,
    'wix-site-id': siteId,
    'Content-Type': 'application/json'
  },
  validateStatus: (status) => {
    return status < 500;
  }
}).then((response) => {
  console.log('=== GET CATALOG VERSION ===');
  console.log(`STATUS ${response.status}`);
  console.log(JSON.stringify(response.data, null, 2));

  if (response.status === 403) {
    console.log('⚠️  403: Permission Denied - check API key permissions and site ownership');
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

