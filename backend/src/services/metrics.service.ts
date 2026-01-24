import { countContacts } from './contact.service'
import { countMoreTone } from './tone.service'

export async function getMetrics() {

  const [toneMoreCount, contactsCount] = await Promise.all([
    countMoreTone(), 
    countContacts()
  ])

  return { 
    ok: true, 
    toneMoreCount, 
    contactsCount 
  }

}
