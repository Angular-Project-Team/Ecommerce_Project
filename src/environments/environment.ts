declare const API_URL: string;

export const environment = {
  production: typeof API_URL !== 'undefined' && API_URL !== 'http://localhost:3000',
  apiUrl: typeof API_URL !== 'undefined' ? API_URL : 'http://localhost:3000'
};