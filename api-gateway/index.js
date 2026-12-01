const express = require('express');
const cors = require('cors');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 8000;

app.use(cors());

// Serve frontend statis
app.use(express.static(path.join(__dirname, 'web')));

// Proxy langsung ke masing-masing service
app.use(
  createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true,
    pathFilter: '/api/users',
    pathRewrite: { '^/api/users': '/users' }
  })
);

app.use(
  createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true,
    pathFilter: '/api/products',
    pathRewrite: { '^/api/products': '/products' }
  })
);

app.use(
  createProxyMiddleware({
    target: 'http://localhost:3003',
    changeOrigin: true,
    pathFilter: '/api/orders',
    pathRewrite: { '^/api/orders': '/orders' }
  })
);

app.listen(PORT, () => {
  console.log(`API Gateway & Web Veloura jalan di http://localhost:${PORT}`);
});