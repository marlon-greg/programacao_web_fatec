/**
 * CONTROLLER — lógica de cada operação
 * ────────────────────────────────────────────────────────────────
 * O Controller recebe req e res do Express, opera nos dados do
 * Model e devolve a resposta. Não sabe como os dados são guardados.
 *
 * "Request" e "Response" são os TIPOS do Express para req e res.
 * O TypeScript exige declarar o tipo dos parâmetros de funções.
 *
 * "import { Request, Response } from 'express'"
 * Desestrutura: importa só esses dois do pacote express.
 */

import { Request, Response } from 'express'
import { usuarios, Usuario } from '../models/usuario.model'

export const listar = (req: Request, res: Response) => {
  res.json(usuarios)
}

export const buscarPorId = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const usuario = usuarios.find(u => u.id === id)
  if (!usuario) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return
  }
  res.json(usuario)
}

export const criar = (req: Request, res: Response) => {
  const { nome, email } = req.body
  if (!nome || !email) {
    res.status(400).json({ erro: 'nome e email são obrigatórios' })
    return
  }
  const novo: Usuario = { id: usuarios.length + 1, nome, email }
  usuarios.push(novo)
  res.status(201).json(novo)
}

export const atualizar = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const index = usuarios.findIndex(u => u.id === id)
  if (index === -1) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return
  }
  usuarios[index] = { ...usuarios[index], ...req.body }
  res.json(usuarios[index])
}

export const remover = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const index = usuarios.findIndex(u => u.id === id)
  if (index === -1) {
    res.status(404).json({ erro: 'Usuário não encontrado' })
    return
  }
  usuarios.splice(index, 1)
  res.status(204).send()
}
