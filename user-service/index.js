const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, name: 'Alya Putri', email: 'alya@veloura.id', tier: 'Gold' },
  { id: 2, name: 'Nadia Larasati', email: 'nadia@veloura.id', tier: 'Silver' }
];

app.get('/users', (req, res) => res.json(users));

app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.json(user);
});

app.listen(PORT, () => console.log(`user-service jalan di http://localhost:${PORT}`));