/**
 * MÓDULO 02 — Express.js + CRUD Completo
 * Programação Web — FATEC Indaiatuba ADS
 * ─────────────────────────────────────────────────────────────────────────────
 * Objetivo: criar uma API REST com Express, com as 5 operações do CRUD.
 * Dados em memória (array) — banco de dados vem no módulo 06.
 *
 * Para rodar:  npm run modulo-02
 * Para parar:  Ctrl+C
 *
 * Instalar antes:
 *   npm install express
 *   npm install @types/express --save-dev
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * POR QUE EXPRESS?
 *
 * No módulo 01, tudo caía no mesmo lugar:
 *   http.createServer((req, res) => {
 *     if (req.url === '/usuarios') { ... }
 *     if (req.url === '/produtos') { ... }   ← vira um if gigante
 *     if (req.url === '/pedidos')  { ... }
 *   })
 *
 * Com Express, cada rota tem sua função:
 *   app.get('/usuarios', (req, res) => { ... })    ← organizado
 *   app.get('/produtos',  (req, res) => { ... })
 *   app.post('/usuarios', (req, res) => { ... })
 */

// ─── PASSO 1: importar o Express ─────────────────────────────────────────────
//
// "express" é um pacote instalado via npm (não é nativo como o "http").
// Você o instalou com: npm install express
//
// A função express() retorna um objeto "app" que é a nossa aplicação.
// Tudo passa por esse objeto: rotas, middlewares, configurações.
//
import express from 'express'


// ─── PASSO 2: criar a aplicação e definir a porta ────────────────────────────
//
// express() →  cria e retorna a aplicação Express.
// "app"     →  convenção universal. Poderíamos chamar de qualquer coisa.
//
const app = express()
const PORT: number = 3000


// ─── PASSO 3: middleware express.json() ──────────────────────────────────────
//
// MIDDLEWARE é uma função que roda ANTES de chegar nas rotas.
// Funciona como um filtro ou tradutor na chegada das requisições.
//
// "app.use()" registra um middleware para TODAS as rotas.
//
// "express.json()" é um middleware que:
//   1. Lê o body da requisição (que chega como texto)
//   2. Converte de texto JSON → objeto JavaScript
//   3. Coloca o resultado em req.body
//
// SEM esse middleware:
//   POST /usuarios com body { "nome": "Ana" }
//   req.body → undefined  (nada, não funciona)
//
// COM esse middleware:
//   req.body → { nome: 'Ana' }  (objeto JavaScript, pronto para usar)
//
// OBRIGATÓRIO: deve vir ANTES das rotas. Se colocar depois, não funciona.
//
app.use(express.json())


// ─── PASSO 4: definir o tipo da entidade (TypeScript) ────────────────────────
//
// "interface" define o formato que um objeto deve ter.
// É como um contrato: todo objeto Usuario DEVE ter esses campos com esses tipos.
// Se tentar criar um objeto sem "id" ou com "nome" como número, TypeScript reclama.
//
// Por que interface e não class?
// Interface é só a definição do formato — sem lógica.
// Usamos interface quando queremos apenas tipar um objeto de dados.
//
interface Usuario {
  id: number      // identificador único
  nome: string    // nome completo
  email: string   // endereço de email
}


// ─── PASSO 5: dados em memória ───────────────────────────────────────────────
//
// "let" porque o array vai ser modificado (push, filter).
// "Usuario[]" significa: array de objetos do tipo Usuario.
//
// Esses dados existem enquanto o servidor estiver rodando.
// Se reiniciar o servidor, os dados voltam para esse estado inicial.
// Isso é proposital — banco de dados vem no módulo 06.
//
let usuarios: Usuario[] = [
  { id: 1, nome: 'Ana Silva',   email: 'ana@email.com'   },
  { id: 2, nome: 'Bruno Costa', email: 'bruno@email.com' },
]


// ═════════════════════════════════════════════════════════════════════════════
// ROTAS — CRUD COMPLETO
// ═════════════════════════════════════════════════════════════════════════════
//
// CRUD = Create, Read, Update, Delete
// Cada operação mapeia para um método HTTP e um status code:
//
//  Operação   Método   Rota              Status  SQL equivalente
//  ────────   ──────   ────────────────  ──────  ────────────────────────
//  Listar     GET      /usuarios         200     SELECT * FROM usuarios
//  Buscar 1   GET      /usuarios/:id     200     SELECT * WHERE id = ?
//  Criar      POST     /usuarios         201     INSERT INTO usuarios
//  Atualizar  PUT      /usuarios/:id     200     UPDATE usuarios WHERE id = ?
//  Remover    DELETE   /usuarios/:id     204     DELETE FROM usuarios WHERE id = ?
//


// ─── ROTA 1: GET /usuarios — listar todos ────────────────────────────────────
//
// app.get()  →  responde APENAS a requisições GET nessa rota.
//               Se chegar um POST em /usuarios, essa rota não roda.
//
// '/usuarios'  →  o caminho da rota.
//
// (req, res)   →  igual ao módulo 01. O Express também entrega req e res.
//
// res.json()   →  método do Express. Faz tudo automaticamente:
//                 define Content-Type: application/json
//                 converte com JSON.stringify
//                 envia com status 200
//                 Substitui o res.writeHead + res.end do módulo 01.
//
app.get('/usuarios', (req, res) => {
  res.json(usuarios)
})


// ─── ROTA 2: GET /usuarios/:id — buscar por ID ───────────────────────────────
//
// ":id"  →  parâmetro de rota. Captura o valor da URL dinamicamente.
//           GET /usuarios/1  → req.params.id = "1"
//           GET /usuarios/99 → req.params.id = "99"
//
// ATENÇÃO: req.params.id é sempre STRING mesmo parecendo número.
//          Por isso usamos Number() para converter antes de comparar.
//
// .find()  →  método de array que retorna o PRIMEIRO elemento
//             que satisfaz a condição. Retorna undefined se não achar.
//
// Se não encontrar → retorna 404 com mensagem de erro.
// O "return" depois do res.status(404) é OBRIGATÓRIO.
// Sem ele, o código continua e tenta enviar outra resposta → erro.
//
app.get('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id)                   // "1" → 1
  const usuario = usuarios.find(u => u.id === id)    // busca no array

  if (!usuario) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return                                           // ← obrigatório
  }

  res.json(usuario)
})


// ─── ROTA 3: POST /usuarios — criar novo ─────────────────────────────────────
//
// req.body  →  dados enviados pelo cliente no corpo da requisição.
//              Só funciona porque app.use(express.json()) está ativo.
//              No Postman: aba Body → raw → JSON → { "nome": "...", "email": "..." }
//
// Validação básica: se nome ou email vier vazio, retorna 400.
// O operador "!" inverte o valor:
//   !nome → true se nome for undefined, null, '', 0 ou false
//
// id gerado: usuarios.length + 1 (solução simples para memória).
// Em banco de dados, o ID é gerado automaticamente pelo banco.
//
// Status 201 Created → padrão HTTP para criação bem-sucedida.
//
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body

  // validação
  if (!nome || !email) {
    res.status(400).json({ erro: 'nome e email são obrigatórios' })
    return
  }

  const novo: Usuario = {
    id: usuarios.length + 1,
    nome,
    email,
  }

  usuarios.push(novo)
  res.status(201).json(novo)
})


// ─── ROTA 4: PUT /usuarios/:id — atualizar ───────────────────────────────────
//
// .findIndex()  →  retorna a POSIÇÃO (índice) do elemento no array.
//                  Retorna -1 se não encontrar.
//                  Diferente do .find() que retorna o elemento em si.
//
// Spread operator { ...usuarios[index], ...req.body }:
//   Pega todos os campos do usuário existente e sobrescreve
//   com os campos que vieram no body.
//
//   Exemplo:
//   usuário atual:  { id: 1, nome: 'Ana', email: 'ana@x.com' }
//   body enviado:   { nome: 'Ana Silva' }
//   resultado:      { id: 1, nome: 'Ana Silva', email: 'ana@x.com' }
//
//   Assim você pode atualizar só um campo sem precisar mandar todos.
//
app.put('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = usuarios.findIndex(u => u.id === id)

  if (index === -1) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return
  }

  usuarios[index] = { ...usuarios[index], ...req.body }
  res.json(usuarios[index])
})


// ─── ROTA 5: DELETE /usuarios/:id — remover ──────────────────────────────────
//
// .filter()  →  cria um NOVO array com os elementos que passam na condição.
//               Não modifica o array original — atribui o resultado ao "usuarios".
//               Elementos com id diferente do pedido ficam; o com o id some.
//
// Status 204 No Content:
//   DELETE bem-sucedido não retorna body — só o status.
//   Por isso usamos res.status(204).send() e não .json().
//   Se tentar .json() com 204, o Express ignora o body.
//
app.delete('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id)
  usuarios = usuarios.filter(u => u.id !== id)
  res.status(204).send()
})


// ═════════════════════════════════════════════════════════════════════════════
// INICIAR O SERVIDOR
// ═════════════════════════════════════════════════════════════════════════════
//
// Igual ao módulo 01: listen coloca o servidor para escutar na porta.
// A diferença é que agora o Express gerencia as rotas automaticamente.
//
app.listen(PORT, () => {
  console.log(`✅ Express rodando em http://localhost:${PORT}`)
  console.log(``)
  console.log(`   Rotas disponíveis:`)
  console.log(`   GET    http://localhost:${PORT}/usuarios`)
  console.log(`   GET    http://localhost:${PORT}/usuarios/:id`)
  console.log(`   POST   http://localhost:${PORT}/usuarios`)
  console.log(`   PUT    http://localhost:${PORT}/usuarios/:id`)
  console.log(`   DELETE http://localhost:${PORT}/usuarios/:id`)
  console.log(``)
  console.log(`   Parar: Ctrl+C`)
})

/**
 * ─── COMO TESTAR NO POSTMAN ──────────────────────────────────────────────────
 *
 *  1. GET    /usuarios          → lista todos (200)
 *  2. GET    /usuarios/1        → busca Ana (200)
 *  3. GET    /usuarios/99       → não existe (404)
 *  4. POST   /usuarios          → body: { "nome": "Carlos", "email": "c@x.com" } → cria (201)
 *  5. GET    /usuarios          → agora tem 3 usuários
 *  6. PUT    /usuarios/1        → body: { "nome": "Ana Silva" } → atualiza só o nome (200)
 *  7. DELETE /usuarios/2        → remove Bruno (204, sem body)
 *  8. GET    /usuarios          → tem 2 usuários (Ana atualizada + Carlos)
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * ─── DIFERENÇAS DO MÓDULO 01 PARA O 02 ──────────────────────────────────────
 *
 *  Módulo 01 (http nativo)        Módulo 02 (Express)
 *  ─────────────────────────────  ────────────────────────────────
 *  res.writeHead(200, {...})      res.json() faz tudo automaticamente
 *  res.end(JSON.stringify({...})) res.status(201).json({...})
 *  if (req.url === '/...')        app.get('/...', handler)
 *  req.body → undefined           req.body → objeto (com express.json())
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */
