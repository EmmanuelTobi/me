import { Router } from 'express'
import { postTone } from '../controllers/tone.controller'

export const toneRouter = Router()
toneRouter.post('/submit', postTone)
