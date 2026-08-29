/**
 * MODELO — define o tipo e os dados
 * ────────────────────────────────────────────────────────────────
 * No padrão MVC, o Model é responsável pelos dados.
 * É a única camada que conhece a estrutura dos dados.
 * Routes e Controllers não sabem como os dados são armazenados —
 * eles só chamam funções do Model.
 *
 * "export" torna o tipo e os dados disponíveis para outros arquivos.
 */

export interface Usuario {
  id: number
  nome: string
  email: string
}

// Dados iniciais — simula o banco de dados
// No módulo 06, isso será substituído por queries MySQL reais.
export let usuarios: Usuario[] = [
  { id: 1, nome: 'Ana Silva',   email: 'ana@email.com'   },
  { id: 2, nome: 'Bruno Costa', email: 'bruno@email.com' },
]
