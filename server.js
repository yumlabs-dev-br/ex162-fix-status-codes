const express = require('express');
const app = express();
app.use(express.json());

const items = [{ id: 1, name: 'Widget' }, { id: 2, name: 'Gadget' }];
let nextId = 3;

// BUG: status code errado ao criar recurso
app.post('/items', (req, res) => {
  const item = { id: nextId++, name: req.body.name };
  items.push(item);
  res.json(item); // deveria ser 201 Created
});

// BUG: não retorna 404 quando recurso não existe
app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id));
  res.json(item || null); // deveria ser 404 quando null
});

// BUG: DELETE deveria retornar 204 sem body
app.delete('/items/:id', (req, res) => {
  const idx = items.findIndex(i => i.id === Number(req.params.id));
  if (idx !== -1) items.splice(idx, 1);
  res.json({ ok: true }); // deveria ser 204
});

app.listen(3000);
