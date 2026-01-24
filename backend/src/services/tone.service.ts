import { prisma } from './prisma'

export async function recordTone(value: number) {
  const direction = value >= 60 ? 'more' : 'less'
  return prisma.toneEvent.create({ data: { value, direction } })
}

export async function countMoreTone() {
  return prisma.toneEvent.count({ where: { direction: 'more' } })
}
