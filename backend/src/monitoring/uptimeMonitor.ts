// Uptime/health monitoring with alert (basic example)
import axios from 'axios';

const endpoints = [
  'http://localhost:4000/health',
  'http://localhost:3000/'
];

async function checkUptime() {
  for (const url of endpoints) {
    try {
      const res = await axios.get(url, { timeout: 5000 });
      if (res.status >= 200 && res.status < 300) {
        console.log(`[UP] ${url}`);
      } else {
        console.error(`[DOWN] ${url} - Status: ${res.status}`);
      }
    } catch (err) {
      console.error(`[DOWN] ${url} - Erro:`, err.message);
    }
  }
}

checkUptime();
