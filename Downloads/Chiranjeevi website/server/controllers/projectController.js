import mongoose from 'mongoose'
import Project from '../models/Project.js'

const fallback = [
  {
    title: 'Three-Tier AWS Cloud Application',
    description: 'Built multi-zone AWS architecture with EC2/RDS/S3 and Jenkins CI/CD.',
    stack: ['AWS', 'Jenkins', 'Docker'],
    achievements: ['High availability deployment', 'Reduced latency 30%'],
    github: 'https://github.com/Chiranjeevi/three-tier-aws',
  },
]

export const getProjects = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(fallback)
    }
    const projects = await Project.find().lean()
    res.json(projects)
  } catch (err) {
    next(err)
  }
}
