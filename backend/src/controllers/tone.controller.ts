import { Request, Response } from 'express'
import { recordTone } from '../services/tone.service'

export async function postTone(req: Request, res: Response) {
  const { value } = req.body || {}
  const v = Number(value)
  if (!Number.isFinite(v)) {
    res.status(400).json({ 
      ok: false, 
      error: 'Invalid value' 
    })
    return
  }
  await recordTone(v)
  res.json({ 
    ok: true 
  })
}
