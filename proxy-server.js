// proxy-server.js
// Node.js реверс-прокси с HTTPS для лабораторной работы №7
// ESM-версия (совместима с "type": "module" в package.json)

import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Пути к сертификатам (генерируются через vite-plugin-mkcert)
const KEY_PATH = path.resolve(__dirname, 'cert.key');
const CERT_PATH = path.resolve(__dirname, 'cert.crt');

// Проверка наличия сертификатов
if (!fs.existsSync(KEY_PATH) || !fs.existsSync(CERT_PATH)) {
  console.error('❌ Ошибка: не найдены файлы cert.key и cert.crt');
  console.error('   Запустите сначала "npm run dev" (vite-plugin-mkcert создаст их автоматически)');
  console.error('   Затем скопируйте их из C:\\Users\\User\\.vite-plugin-mkcert\\ в корень проекта');
  process.exit(1);
}

// ===== Настройка прокси =====

// 1. API → FastAPI бэкенд (порт 8000)
app.use('/api', createProxyMiddleware({
  target: 'http://localhost:8000/api',   // ← ДОБАВЛЕНО /api в конце
  changeOrigin: true,
  secure: false,
  logLevel: 'info',
}));

// 2. MinIO/S3 хранилище (порт 9000) — для изображений
app.use('/medialab1', createProxyMiddleware({
  target: 'http://localhost:9000/medialab1',   // ← ДОБАВЛЕНО /medialab1 в конце
  changeOrigin: true,
  secure: false,
  logLevel: 'info',
}));

// 3. Фронтенд → Vite dev-сервер (порт 5173) — без изменений
app.use('/', createProxyMiddleware({
  target: 'https://localhost:5173',
  changeOrigin: true,
  secure: false,
  ws: true,
  logLevel: 'info',
}));

// ===== Получение IP-адреса ноутбука =====
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// ===== Запуск HTTPS сервера =====
const PORT = 8443;
const localIP = getLocalIP();

https.createServer({
  key: fs.readFileSync(KEY_PATH),
  cert: fs.readFileSync(CERT_PATH),
}, app).listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('✅ HTTPS Reverse Proxy запущен!');
  console.log(`   Локально:  https://localhost:${PORT}`);
  console.log(`   В сети:    https://${localIP}:${PORT}`);
  console.log('');
  console.log('📱 Откройте на телефоне (в той же Wi-Fi сети):');
  console.log(`   https://${localIP}:${PORT}`);
  console.log('');
  console.log('⚠️  Браузер покажет предупреждение о сертификате —');
  console.log('   нажмите "Дополнительно" → "Перейти на сайт"');
  console.log('');
  console.log('🔄 Проксирование:');
  console.log(`   /api       → http://localhost:8000 (FastAPI)`);
  console.log(`   /medialab1 → http://localhost:9000 (MinIO)`);
  console.log(`   /          → https://localhost:5173 (Vite)`);
  console.log('');
});