require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  password: 'sigaenfrente09',
  host: 'localhost',
  port: 5432,
  database: 'portfoliodb',
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Erro ao conectar no banco:', err.message);
  } else {
    console.log('Conectado com sucesso! Hora do banco:', res.rows[0].now);
  }
  pool.end();
});