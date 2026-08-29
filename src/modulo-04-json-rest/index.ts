/**
 * MÓDULO 04 — APIs REST + Validação + Status Codes
 * Programação Web — FATEC Indaiatuba ADS
 * ────────────────────────────────────────────────────────────────
 * Objetivo: aprofundar princípios REST, validação robusta,
 * status codes corretos e filtro por query string.
 *
 * Para rodar: npm run modulo-04
 */

import express from 'express'

const app = express()
const PORT = 3000
app.use(express.json())

interface Produto {
  id: number
  nome: string
  preco: number
  categoria: string
  estoque: number
}

let produtos: Produto[] = [
  { id: 1, nome: 'Notebook Dell',  preco: 3500, categoria: 'eletronicos', estoque: 10 },
  { id: 2, nome: 'Mouse Logitech', preco: 150,  categoria: 'eletronicos', estoque: 50 },
  { id: 3, nome: 'Mesa de Escritório', preco: 800, categoria: 'moveis', estoque: 5 },
]

// GET /produtos?categoria=eletronicos&precoMax=200
// req.query captura os parâmetros depois do "?" na URL.
// Diferença de req.params (:id na rota): params = obrigatório, identifica o recurso.
//                                         query  = opcional, filtra ou pagina.
app.get('/produtos', (req, res) => {
  const { categoria, precoMax } = req.query

  let resultado = [...produtos] // cópia do array para não modificar o original

  if (categoria) {
    resultado = resultado.filter(p => p.categoria === categoria)
  }

  if (precoMax) {
    resultado = resultado.filter(p => p.preco <= Number(precoMax))
  }

  res.json({
    total: resultado.length,
    produtos: resultado,
  })
})

app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id)
  const produto = produtos.find(p => p.id === id)
  if (!produto) {
    res.status(404).json({ erro: 'Produto não encontrado', id })
    return
  }
  res.json(produto)
})

// Validação mais robusta no POST
app.post('/produtos', (req, res) => {
  const { nome, preco, categoria, estoque } = req.body

  // Valida campos obrigatórios
  const camposFaltando = []
  if (!nome)      camposFaltando.push('nome')
  if (!preco)     camposFaltando.push('preco')
  if (!categoria) camposFaltando.push('categoria')

  if (camposFaltando.length > 0) {
    res.status(400).json({
      erro: 'Campos obrigatórios faltando',
      campos: camposFaltando,
    })
    return
  }

  // Valida tipos
  if (typeof preco !== 'number' || preco <= 0) {
    res.status(400).json({ erro: 'preco deve ser um número positivo' })
    return
  }

  const novo: Produto = {
    id: produtos.length + 1,
    nome,
    preco,
    categoria,
    estoque: estoque ?? 0, // se não veio, padrão é 0. ?? = nullish coalescing
  }

  produtos.push(novo)
  res.status(201).json(novo)
})

app.put('/produtos/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = produtos.findIndex(p => p.id === id)
  if (index === -1) {
    res.status(404).json({ erro: 'Produto não encontrado' })
    return
  }
  produtos[index] = { ...produtos[index], ...req.body }
  res.json(produtos[index])
})

app.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = produtos.findIndex(p => p.id === id)
  if (index === -1) {
    res.status(404).json({ erro: 'Produto não encontrado' })
    return
  }
  produtos.splice(index, 1)
  res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`✅ REST API rodando em http://localhost:${PORT}`)
  console.log(`   GET  /produtos?categoria=eletronicos`)
  console.log(`   GET  /produtos?precoMax=200`)
})
