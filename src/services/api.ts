import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://ecommerce.routemisr.com';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available (only in browser)
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('userToken');
    console.log('🔑 API Interceptor - Token from localStorage:', token ? token.substring(0, 30) + '...' : 'NULL');
    if (token) {
      config.headers.token = token;
      console.log('✅ Token added to request headers');
    } else {
      console.error('❌ NO TOKEN FOUND IN LOCALSTORAGE!');
    }
  }
  return config;
});

export default api;
