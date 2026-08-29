/**
 * MÓDULO 01 — Servidor HTTP Básico
 * Programação Web — FATEC Indaiatuba ADS
 * ─────────────────────────────────────
 * Objetivo: criar um servidor web do zero sem nenhum framework.
 *
 * Para rodar:  npm run modulo-01
 * Para parar:  Ctrl+C
 */

// ─── PASSO 1: importar o módulo HTTP ─────────────────────────────────────────
//
// "import" traz código de outro lugar para dentro deste arquivo.
// "http" é um módulo NATIVO do Node.js — já vem instalado, sem npm install.
// Ele implementa o protocolo HTTP: o protocolo de comunicação da web.
//
//  import       →  trazer para dentro
//  http         →  o nome que damos ao módulo aqui dentro (convenção)
//  from 'http'  →  de onde vem (nome do módulo nativo)
//
import http from 'http'


// ─── PASSO 2: definir a porta ────────────────────────────────────────────────
//
// "const"    →  constante: o valor não muda depois de definido.
//               Use const por padrão. Use "let" só quando precisar mudar.
//               Nunca use "var" em código novo.
//
// "PORT"     →  nome em MAIÚSCULAS = convenção para constantes de configuração.
//
// ": number" →  tipagem TypeScript. Só aceita número.
//               Tente colocar 'três mil' — o VS Code sublinha ANTES de rodar.
//               Essa é a vantagem do TypeScript: erro aparece enquanto você escreve.
//
// "3000"     →  porta onde o servidor escuta.
//
//  Portas importantes:
//  80    → HTTP padrão (browser usa automaticamente)
//  443   → HTTPS (versão criptografada)
//  3000  → convenção desenvolvimento Node.js
//  3306  → MySQL (você já usa em Banco de Dados!)
//
const PORT: number = 3000


// ─── PASSO 3: criar o servidor ───────────────────────────────────────────────
//
// "http.createServer()" cria e retorna um objeto servidor.
//  create  →  criar
//  Server  →  servidor
//
// Recebe uma função como argumento — o REQUEST HANDLER (gerenciador de requisições).
// Ela roda automaticamente a cada requisição que chegar.
// Você não chama essa função — o Node chama. Você só define o que ela faz.
//
// A função recebe dois parâmetros que o NODE CRIA e entrega:
//
//  req  (request = requisição)  →  tudo que o cliente enviou:
//    req.url      →  caminho acessado:  "/"  "/usuarios"  "/produtos/42"
//    req.method   →  método HTTP:  "GET"  "POST"  "PUT"  "DELETE"
//    req.headers  →  cabeçalhos: { host: 'localhost:3000' }
//
//  res  (response = resposta)  →  ferramentas para montar e enviar a resposta:
//    res.writeHead()  →  define status code e headers (ANTES do end)
//    res.end()        →  envia o body e FECHA a conexão (UMA VEZ por requisição)
//
const servidor = http.createServer((req, res) => {

  // Loga no terminal cada requisição. Template literal (crase) injeta variáveis com ${}.
  // Resultado: "GET /"  ou  "POST /usuarios"  etc.
  console.log(`${req.method} ${req.url}`)


  // ─── PASSO 4: definir o status code e os headers ─────────────────────────
  //
  // Primeiro argumento: status code HTTP
  //   200  →  OK               GET e PUT bem-sucedidos
  //   201  →  Created          POST bem-sucedido (criou algo)
  //   204  →  No Content       DELETE bem-sucedido (sem body de retorno)
  //   400  →  Bad Request      dados inválidos enviados pelo cliente
  //   404  →  Not Found        recurso não existe
  //   500  →  Internal Error   bug no servidor
  //
  // Segundo argumento: headers da resposta (objeto chave-valor).
  // Content-Type: application/json  →  avisa o cliente que a resposta é JSON.
  //
  res.writeHead(200, { 'Content-Type': 'application/json' })


  // ─── PASSO 5: enviar a resposta e fechar a conexão ───────────────────────
  //
  // res.end() faz duas coisas:
  //   1. Envia o argumento como body da resposta.
  //   2. Fecha a conexão com o cliente.
  //
  // Por que JSON.stringify()?
  //   res.end() só aceita TEXTO — não objetos JavaScript.
  //   JSON.stringify converte objeto → string JSON:
  //
  //   { mensagem: 'Olá' }      ←  objeto em memória (não pode trafegar na rede)
  //   '{"mensagem":"Olá"}'     ←  texto JSON (pode trafegar na rede)
  //
  //   JSON.parse() faz o inverso: texto → objeto. Usaremos no módulo 02.
  //
  res.end(JSON.stringify({
    mensagem: 'Servidor funcionando!',
    modulo: '01 — HTTP Básico',
    timestamp: new Date().toISOString()
  }))

}) // ← fecha o createServer


// ─── PASSO 6: colocar o servidor para escutar ────────────────────────────────
//
// servidor.listen(PORT, callback)
//  listen  →  escutar
//
// O processo Node entra em um EVENT LOOP — fica esperando eventos (conexões).
// Por isso o terminal "trava". Para encerrar: Ctrl+C.
//
// O callback roda UMA VEZ quando o servidor estiver pronto.
// (Diferente do request handler do createServer, que roda por requisição.)
//
servidor.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`)
  console.log(`   Teste no Postman: GET http://localhost:${PORT}`)
  console.log(`   Parar: Ctrl+C`)
})

/**
 * ─── FLUXO COMPLETO ──────────────────────────────────────────
 *
 *  Postman → GET http://localhost:3000
 *       ↓
 *  Node detecta conexão na porta 3000
 *       ↓
 *  Cria req e res, chama o request handler
 *       ↓
 *  console.log  → aparece no terminal
 *  res.writeHead(200, {...})  → status OK + Content-Type JSON
 *  res.end(JSON.stringify({...}))  → envia o JSON e fecha
 *       ↓
 *  Postman recebe { mensagem, modulo, timestamp } com status 200
 * ─────────────────────────────────────────────────────────────
 */
