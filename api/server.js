require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Portfolio API is online!' });
});

app.get('/api/projects', async (req, res) => {
  try {
    res.json([
      { id: 1, name: 'Portfolio Site', technology: 'HTML/CSS/JS' },
      { id: 2, name: 'Studies API', technology: 'Node/Express/Postgres' }
    ]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/contato', async (req, res) => {
  const { nome, email, mensagem } = req.body;

  if (!nome || !email || !mensagem) {
    return res.status(400).json({ error: 'Nome, email e mensagem são obrigatórios' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO contatos (nome, email, mensagem) VALUES ($1, $2, $3) RETURNING id, created_at',
      [nome, email, mensagem]
    );
    res.status(201).json({
      message: 'Mensagem salva com sucesso!',
      id: result.rows[0].id,
      created_at: result.rows[0].created_at
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao salvar mensagem' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.post('/api/contato', async (req, res) => {
  const { nome, email, mensagem } = req.body;

  if (!nome || !email || !mensagem) {
    return res.status(400).json({ error: 'Nome, email e mensagem são obrigatórios' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO contatos (nome, email, mensagem) VALUES ($1, $2, $3) RETURNING id, created_at',
      [nome, email, mensagem]
    );
    res.status(201).json({
      message: 'Mensagem salva com sucesso!',
      id: result.rows[0].id,
      created_at: result.rows[0].created_at
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao salvar mensagem' });
  }
});