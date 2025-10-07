// Test API connection
const axios = require('axios');

const API_URL = 'https://ecommerce.routemisr.com';

async function testLogin() {
  console.log('Testing API connection...\n');
  
  try {
    // Test with sample credentials
    const response = await axios.post(`${API_URL}/api/v1/auth/signin`, {
      email: 'test@example.com',
      password: 'Test123'
    });
    
    console.log('✅ API is working!');
    console.log('Response:', response.data);
  } catch (error) {
    console.log('❌ API Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Message:', error.response.data?.message || error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
}

testLogin();
