/**
 * MÓDULO 03 — Padrão MVC
 * Programação Web — FATEC Indaiatuba ADS
 * ────────────────────────────────────────────────────────────────
 * Objetivo: refatorar o CRUD do módulo 02 separando em camadas.
 *
 * Estrutura MVC:
 *   models/      → dados e tipos (o que guardar)
 *   controllers/ → lógica de cada operação (o que fazer)
 *   routes/      → mapeamento URL → controller (quem chama o quê)
 *   index.ts     → apenas setup e app.listen
 *
 * O comportamento é IDÊNTICO ao módulo 02.
 * O que muda é a ORGANIZAÇÃO — cada arquivo tem uma responsabilidade.
 *
 * Para rodar: npm run modulo-03
 */

import express from 'express'
import { router } from './routes/usuario.routes'

const app = express()
const PORT = 3000

app.use(express.json())

// app.use('/usuarios', router) registra o router com prefixo /usuarios.
// Dentro do router, '/' vira '/usuarios', '/:id' vira '/usuarios/:id'.
app.use('/usuarios', router)

app.listen(PORT, () => {
  console.log(`✅ MVC rodando em http://localhost:${PORT}`)
  console.log(`   Fluxo: routes → controllers → models`)
})
