const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Satin Pointed Heels', category: 'Heels', price: 289000, stock: 10 },
  { id: 2, name: 'Silk Ribbon Blouse', category: 'Blouse', price: 179000, stock: 15 },
  { id: 3, name: 'High-Waist Tailored Trousers', category: 'Trousers', price: 219000, stock: 8 }
];

app.get('/products', (req, res) => res.json(products));

app.get('/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan' });
  res.json(product);
});

app.post('/products/reduce-stock', (req, res) => {
  const { productId, qty } = req.body;
  const product = products.find((p) => p.id === Number(productId));
  if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan' });
  if (product.stock < qty) return res.status(400).json({ message: 'Stok tidak cukup' });
  product.stock -= qty;
  res.json(product);
});

app.listen(PORT, () => console.log(`catalog-service jalan di http://localhost:${PORT}`));