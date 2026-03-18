import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import projectRoutes from './routes/projectRoutes.js'
import experienceRoutes from './routes/experienceRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import { notFound, errorHandler } from './middleware/error.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('tiny'))

app.get('/', (req, res) => {
  res.json({ message: 'Portfolio API is running' })
})

app.use('/api/projects', projectRoutes)
app.use('/api/experience', experienceRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/admin', adminRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
