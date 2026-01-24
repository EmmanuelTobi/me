import { Router } from 'express'
import { getMetricsController } from '../controllers/metrics.controller'

export const metricsRouter = Router()
metricsRouter.get('/check', getMetricsController)
