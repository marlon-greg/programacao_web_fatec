/**
 * MÓDULO 05 — Autenticação com Sessões e bcrypt
 * Programação Web — FATEC Indaiatuba ADS
 * ────────────────────────────────────────────────────────────────
 * Objetivo: implementar login/logout com sessões e senha com hash.
 *
 * Instalar:
 *   npm install express-session bcrypt
 *   npm install @types/express-session @types/bcrypt --save-dev
 *
 * Para rodar: npm run modulo-05
 */

import express from 'express'
import session from 'express-session'
import bcrypt from 'bcrypt'

const app = express()
const PORT = 3000
app.use(express.json())

// express-session: cria e gerencia sessões.
// "secret" → chave para assinar o cookie de sessão. Em produção, usar variável de ambiente.
// "resave" → não resalvar sessão se não houve modificação.
// "saveUninitialized" → não salvar sessão vazia.
app.use(session({
  secret: 'chave-secreta-dev',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,   // cookie não acessível via JavaScript do browser (segurança)
    maxAge: 1000 * 60 * 60, // 1 hora em milissegundos
  }
}))

// Usuários com senhas em HASH (nunca guardar senha em texto puro).
// bcrypt.hashSync(senha, saltRounds) → gera o hash.
// saltRounds = custo computacional. 10 é o padrão recomendado.
const usuarios = [
  { id: 1, email: 'ana@email.com', senhaHash: bcrypt.hashSync('123456', 10) },
  { id: 2, email: 'bruno@email.com', senhaHash: bcrypt.hashSync('senha2', 10) },
]

// Middleware de autenticação: verifica se há sessão ativa.
// "next()" → passa para o próximo middleware ou rota.
// Se não tiver sessão, retorna 401 Unauthorized.
const autenticado = (req: any, res: any, next: any) => {
  if (!req.session.usuarioId) {
    res.status(401).json({ erro: 'Não autenticado. Faça login primeiro.' })
    return
  }
  next()
}

// POST /auth/login
// bcrypt.compareSync(senhaDigitada, hash) → compara sem revelar a senha original.
app.post('/auth/login', (req: any, res) => {
  const { email, senha } = req.body

  const usuario = usuarios.find(u => u.email === email)
  if (!usuario) {
    res.status(401).json({ erro: 'Email ou senha inválidos' })
    return
  }

  const senhaCorreta = bcrypt.compareSync(senha, usuario.senhaHash)
  if (!senhaCorreta) {
    res.status(401).json({ erro: 'Email ou senha inválidos' })
    return
  }

  // Salva o ID do usuário na sessão → usuário está logado.
  req.session.usuarioId = usuario.id
  res.json({ mensagem: 'Login realizado', usuarioId: usuario.id })
})

// POST /auth/logout
app.post('/auth/logout', (req: any, res) => {
  req.session.destroy()
  res.json({ mensagem: 'Logout realizado' })
})

// GET /perfil — rota protegida (só para usuários logados)
// O middleware "autenticado" roda antes do handler desta rota.
app.get('/perfil', autenticado, (req: any, res) => {
  res.json({
    mensagem: 'Você está autenticado',
    usuarioId: req.session.usuarioId,
  })
})

app.listen(PORT, () => {
  console.log(`✅ Auth rodando em http://localhost:${PORT}`)
  console.log(`   POST /auth/login  → { "email": "ana@email.com", "senha": "123456" }`)
  console.log(`   GET  /perfil      → rota protegida`)
  console.log(`   POST /auth/logout → encerra a sessão`)
})
