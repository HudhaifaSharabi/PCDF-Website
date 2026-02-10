// Test script to verify Frappe API connection
// Run with: node test-frappe-api.js

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

const FRAPPE_BASE_URL = process.env.FRAPPE_BASE_URL;
const FRAPPE_AUTH_TOKEN = process.env.FRAPPE_AUTH_TOKEN;

console.log('🔍 Testing Frappe API Connection...\n');
console.log('📍 Base URL:', FRAPPE_BASE_URL || '❌ MISSING');
console.log('🔑 Auth Token:', FRAPPE_AUTH_TOKEN ? '✅ Present' : '❌ MISSING');
console.log('');

if (!FRAPPE_BASE_URL || !FRAPPE_AUTH_TOKEN) {
  console.error('❌ Missing environment variables. Check your .env.local file.');
  process.exit(1);
}

async function testEndpoint(endpoint, locale = 'ar') {
  const url = `${FRAPPE_BASE_URL}/api/method/${endpoint}?locale=${locale}`;
  
  console.log(`\n🧪 Testing: ${endpoint}`);
  console.log(`📡 URL: ${url}`);
  
  try {
    const startTime = Date.now();
    const response = await fetch(url, {
      headers: {
        'Authorization': FRAPPE_AUTH_TOKEN,
        'Accept': 'application/json',
      },
    });
    
    const duration = Date.now() - startTime;
    
    console.log(`⏱️  Response Time: ${duration}ms`);
    console.log(`📊 Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const text = await response.text();
      console.error(`❌ Error Response:\n${text}`);
      return false;
    }
    
    const data = await response.json();
    console.log(`✅ Success! Data structure:`);
    console.log(JSON.stringify(data, null, 2).substring(0, 500) + '...');
    
    return true;
  } catch (error) {
    console.error(`❌ Fetch Failed:`, error.message);
    return false;
  }
}

async function runTests() {
  console.log('═══════════════════════════════════════════════');
  console.log('         FRAPPE API CONNECTION TEST');
  console.log('═══════════════════════════════════════════════');
  
  const endpoints = [
    'simsaar_site.api.get_home_hero',
    'simsaar_site.api.get_navbar',
  ];
  
  const results = [];
  
  for (const endpoint of endpoints) {
    const success = await testEndpoint(endpoint);
    results.push({ endpoint, success });
  }
  
  console.log('\n');
  console.log('═══════════════════════════════════════════════');
  console.log('                   SUMMARY');
  console.log('═══════════════════════════════════════════════');
  
  results.forEach(({ endpoint, success }) => {
    const status = success ? '✅ PASS' : '❌ FAIL';
    console.log(`${status} - ${endpoint}`);
  });
  
  const allPassed = results.every(r => r.success);
  
  if (allPassed) {
    console.log('\n✅ All tests passed! Frappe API is working correctly.');
    console.log('   If Vercel still shows 500, check Environment Variables on Vercel.');
  } else {
    console.log('\n❌ Some tests failed. Check:');
    console.log('   1. Auth token is valid and not expired');
    console.log('   2. Frappe server is running and accessible');
    console.log('   3. API methods exist in Frappe');
  }
}

runTests().catch(console.error);
