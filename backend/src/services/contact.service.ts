import { prisma } from './prisma'

export async function createContact(name: string, email: string, message: string) {
  return prisma.contact.create({ data: { name, email, message } })
}

export async function countContacts() {
  return prisma.contact.count()
}
