// Metron has no CORS support, and the key must not reach the browser, so the dev server adds it here.
process.loadEnvFile(new URL('.env', import.meta.url));

export default {
  '/api': {
    target: 'https://metron.cloud',
    changeOrigin: true,
    headers: { Authorization: `Bearer ${process.env.METRON_API_KEY}` },
  },
};
