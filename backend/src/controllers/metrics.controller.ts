import { Request, Response } from 'express'
import { getMetrics } from '../services/metrics.service'

export async function getMetricsController(_req: Request, res: Response) {
  const m = await getMetrics()
  res.json(m)
}
