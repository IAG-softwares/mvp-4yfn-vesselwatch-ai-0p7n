import { Router } from 'express'
import vesselsRoutes from './vessels.js'
import maintenanceRoutes from './maintenance.js'
import alertsRoutes from './alerts.js'
import dashboardRoutes from './dashboard.js'

const router = Router()

router.use('/vessels', vesselsRoutes)
router.use('/maintenance', maintenanceRoutes)
router.use('/alerts', alertsRoutes)
router.use('/dashboard', dashboardRoutes)

export default router
