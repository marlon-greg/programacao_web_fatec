/**
 * ROUTES — mapeia URLs para controllers
 * ────────────────────────────────────────────────────────────────
 * O Router só define qual URL chama qual função do Controller.
 * Sem lógica aqui — só o mapeamento.
 *
 * Router do Express: agrupa rotas com um prefixo em comum.
 * No index.ts: app.use('/usuarios', router)
 * Aqui dentro: router.get('/') equivale a GET /usuarios
 *              router.get('/:id') equivale a GET /usuarios/:id
 */

import { Router } from 'express'
import { listar, buscarPorId, criar, atualizar, remover } from '../controllers/usuario.controller'

export const router = Router()

router.get('/',    listar)
router.get('/:id', buscarPorId)
router.post('/',   criar)
router.put('/:id', atualizar)
router.delete('/:id', remover)
