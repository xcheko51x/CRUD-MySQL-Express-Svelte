const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// GET
app.get('/usuarios', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM usuarios');
  res.json(rows);
});

// POST
app.post('/usuarios', async (req, res) => {
  const { nombre, email } = req.body;

  await db.query(
    'INSERT INTO usuarios (nombre, email) VALUES (?, ?)',
    [nombre, email]
  );

  res.json({ mensaje: 'creado' });
});

// PUT
app.put('/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;

  await db.query(
    'UPDATE usuarios SET nombre=?, email=? WHERE id=?',
    [nombre, email, id]
  );

  res.json({ mensaje: 'actualizado' });
});

// DELETE
app.delete('/usuarios/:id', async (req, res) => {
  const { id } = req.params;

  await db.query('DELETE FROM usuarios WHERE id=?', [id]);

  res.json({ mensaje: 'eliminado' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});