import mongoose from 'mongoose'
import Experience from '../models/Experience.js'

const fallback = [
  {
    title: 'DevOps Intern',
    company: 'Starkzapp Technologies',
    period: 'Jun 2024 - Aug 2024',
    details: ['Jenkins CI/CD support', 'AWS monitoring'],
  },
]

export const getExperience = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(fallback)
    }
    const experience = await Experience.find().lean()
    res.json(experience)
  } catch (err) {
    next(err)
  }
}
