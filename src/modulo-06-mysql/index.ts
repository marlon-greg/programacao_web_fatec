/**
 * MÓDULO 06 — MySQL + CRUD com Banco de Dados Real
 * Programação Web — FATEC Indaiatuba ADS
 * ────────────────────────────────────────────────────────────────
 * Objetivo: substituir o array em memória por um banco MySQL real.
 *
 * Instalar:
 *   npm install mysql2
 *
 * Configurar MySQL antes de rodar:
 *   CREATE DATABASE fatec_pweb;
 *   USE fatec_pweb;
 *   CREATE TABLE usuarios (
 *     id    INT AUTO_INCREMENT PRIMARY KEY,
 *     nome  VARCHAR(100) NOT NULL,
 *     email VARCHAR(100) NOT NULL UNIQUE
 *   );
 *
 * Para rodar: npm run modulo-06
 */

import express from 'express'
import mysql from 'mysql2/promise'

const app = express()
const PORT = 3000
app.use(express.json())

// Pool de conexões: gerencia múltiplas conexões simultâneas.
// Mais eficiente que abrir/fechar uma conexão por requisição.
// Em produção, as configurações viriam de variáveis de ambiente (.env).
const pool = mysql.createPool({
  host:     'localhost',
  user:     'root',
  password: '',          // sua senha do MySQL
  database: 'fatec_pweb',
  waitForConnections: true,
  connectionLimit: 10,   // máximo de conexões simultâneas
})

// Todas as rotas usam async/await para esperar as queries do banco.
// "await pool.query()" executa a query e espera o resultado.
// O banco retorna [rows, fields] — só usamos rows.

// Prepared statements: o "?" é substituído pelo valor com segurança.
// Protege contra SQL Injection — nunca concatene valores na query!

app.get('/usuarios', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM usuarios')
  res.json(rows)
})

app.get('/usuarios/:id', async (req, res) => {
  const [rows]: any = await pool.query(
    'SELECT * FROM usuarios WHERE id = ?',
    [req.params.id]           // ← valor do prepared statement
  )

  if (rows.length === 0) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return
  }

  res.json(rows[0])
})

app.post('/usuarios', async (req, res) => {
  const { nome, email } = req.body

  if (!nome || !email) {
    res.status(400).json({ erro: 'nome e email são obrigatórios' })
    return
  }

  const [result]: any = await pool.query(
    'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
    [nome, email]
  )

  res.status(201).json({
    id: result.insertId,      // ID gerado pelo banco automaticamente
    nome,
    email,
  })
})

app.put('/usuarios/:id', async (req, res) => {
  const { nome, email } = req.body
  await pool.query(
    'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
    [nome, email, req.params.id]
  )
  const [rows]: any = await pool.query(
    'SELECT * FROM usuarios WHERE id = ?',
    [req.params.id]
  )
  res.json(rows[0])
})

app.delete('/usuarios/:id', async (req, res) => {
  await pool.query(
    'DELETE FROM usuarios WHERE id = ?',
    [req.params.id]
  )
  res.status(204).send()
})

app.listen(PORT, async () => {
  // Testa a conexão com o banco ao iniciar
  try {
    await pool.query('SELECT 1')
    console.log(`✅ Conectado ao MySQL`)
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`)
  } catch (err) {
    console.error('❌ Erro ao conectar ao MySQL:', err)
    console.error('   Verifique se o MySQL está rodando e as configurações do pool.')
  }
})
