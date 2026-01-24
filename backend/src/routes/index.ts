import { contactRouter } from '../routes/contact.routes'
import { toneRouter } from '../routes/tone.routes'
import { metricsRouter } from '../routes/metrics.routes'
import { healthRouter } from '../routes/health.routes'
import { Router } from 'express'

export const router = Router()

router.use('/health', healthRouter)
router.use('/contact', contactRouter)
router.use('/tone', toneRouter)
router.use('/metrics', metricsRouter)
