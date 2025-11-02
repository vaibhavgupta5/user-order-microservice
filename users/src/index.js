import express from 'express';

const app = express();
app.use(express.json());

const users = new Map([
  ['u1', { id: 'u1', name: 'Alice', email: 'alice@example.com' }],
  ['u2', { id: 'u2', name: 'Bob', email: 'bob@example.com' }]
]);

app.get('/users/:id', (req, res) => {
  const u = users.get(req.params.id);
  if (!u) return res.status(404).json({ error: 'user not found' });
  res.json(u);
});

app.get('/', (req, res) => res.json({ service: 'users', status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Users mock listening on ${PORT}`));
