import { Router } from 'express'
import mongoose from 'mongoose'
import Report from './Report.js'
const router = Router()
router.get('/', async (req, res) => {
  const reports = await Report.find().sort({ createdAt: -1 })
  res.json(reports)
})
router.post('/', async (req, res) => {
  const { item, place, kind } = req.body ?? {}
  if (typeof item !== 'string' || typeof place !== 'string' ||
      !['Lost', 'Found'].includes(kind)) {
    return res.status(400).json({ error: 'Provide item, place and Lost or Found.' })
  }
  const report = await Report.create({ item, place, kind })
  res.status(201).json(report)
})
router.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: 'Invalid report ID.' })
  }
  next()
})
router.patch('/:id', async (req, res) => {
  if (typeof req.body?.returned !== 'boolean') {
    return res.status(400).json({ error: 'Use true or false for returned.' })
  }
  const report = await Report.findByIdAndUpdate(
    req.params.id, { returned: req.body.returned },
    { returnDocument: 'after', runValidators: true }
  )
  if (!report) return res.status(404).json({ error: 'Report missing.' })
  res.json(report)
})
router.delete('/:id', async (req, res) => {
  const report = await Report.findByIdAndDelete(req.params.id)
  if (!report) return res.status(404).json({ error: 'Report missing.' })
  res.json({ deleted: report._id })
})
export default router