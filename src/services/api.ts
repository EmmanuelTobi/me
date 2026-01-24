export type Metrics = {
  ok: boolean
  toneMoreCount: number
  contactsCount: number
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export async function getMetrics(): Promise<Metrics | null> {
  try {
    const res = await fetch(`${API_URL}/api/metrics/check`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function postTone(value: number): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/tone/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    })
    return res.ok
  } catch {
    return false
  }
}
