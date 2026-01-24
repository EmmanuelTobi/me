import { Request, Response } from 'express'
import { createContact } from '../services/contact.service'

export async function postContact(req: Request, res: Response) {
  const { name, email, message } = req.body || {}
  if (!name || !email || !message) {
    res.status(400).json({ 
      ok: false, 
      error: 'Missing fields' 
    })
    return
  }
  const created = await createContact(name, email, message)
  res.json({ 
    ok: true, 
    id: created.id 
  })
}
