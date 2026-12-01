const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());

const orders = [];

app.get('/orders', (req, res) => res.json(orders));

app.post('/orders', async (req, res) => {
  const { userId, productId, qty = 1 } = req.body;
  try {
    const userRes = await axios.get(`http://localhost:3001/users/${userId}`);
    const productRes = await axios.get(`http://localhost:3002/products/${productId}`);

    if (productRes.data.stock < qty) {
      return res.status(400).json({ message: 'Stok produk tidak mencukupi' });
    }

    await axios.post('http://localhost:3002/products/reduce-stock', { productId, qty });

    const newOrder = {
      id: orders.length + 1,
      user: userRes.data,
      product: {
        id: productRes.data.id,
        name: productRes.data.name,
        price: productRes.data.price
      },
      qty,
      total: productRes.data.price * qty,
      status: 'CREATED'
    };

    orders.push(newOrder);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({
      message: 'Gagal memproses pesanan antar-service',
      detail: err.response?.data?.message || err.message
    });
  }
});

app.listen(PORT, () => console.log(`order-service jalan di http://localhost:${PORT}`));