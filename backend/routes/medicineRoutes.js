import express from 'express'
import { createMedicine, getMedicine, getMedicines } from '../controllers/medicineController.js'

const router = express.Router()

router.route('/').get(getMedicines).post(createMedicine)
router.route('/:id').get(getMedicine)

export default router
