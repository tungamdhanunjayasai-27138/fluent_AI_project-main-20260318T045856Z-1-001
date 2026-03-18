const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://fluentai-backend-p1p3.onrender.com';
export const API_BASE_URL = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl;

// Debug logging
console.log('Environment NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
console.log('Final API_BASE_URL:', API_BASE_URL);
console.log('Current environment:', process.env.NODE_ENV);