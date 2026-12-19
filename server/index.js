import express from 'express'
import mongoose from 'mongoose'
import routes from './routes.js'
const app = express()
app.use(express.json({ limit: '10kb' }))
app.use('/api/reports', routes)
app.use((req, res) => {
  res.status(404).json({ error: 'Unknown endpoint.' })
})
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON.' })
  }
  if (err.status === 413) {
    return res.status(413).json({ error: 'Request too large.' })
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Item and place need 2–60 characters each.' })
  }
  console.error(err.name)
  res.status(500).json({ error: 'Server error. Check the database.' })
})
try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  app.listen(5000, '127.0.0.1', () => {
    console.log('Database connected. API at http://127.0.0.1:5000/api/reports')
  })
} catch (err) {
  console.error('Connection failed. Check MongoDB and .env', err.name)
  process.exit(1)
}