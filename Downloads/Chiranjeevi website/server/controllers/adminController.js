import jwt from 'jsonwebtoken'
import Project from '../models/Project.js'
import Contact from '../models/Contact.js'

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || 'defaultsecret', {
    expiresIn: process.env.JWT_EXPIRES || '7d',
  })
}

export const loginAdmin = (req, res) => {
  const { email, password } = req.body
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'StrongPass123'

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = generateToken({ email })
  res.json({ token, expiresIn: process.env.JWT_EXPIRES || '7d' })
}

export const getAdminProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().lean()
    res.json(projects)
  } catch (err) {
    next(err)
  }
}

export const createAdminProject = async (req, res, next) => {
  try {
    const { title, description, stack, achievements, github } = req.body
    if (!title || !description) {
      return res.status(400).json({ message: 'title and description are required' })
    }
    const project = new Project({ title, description, stack, achievements, github })
    await project.save()
    res.status(201).json(project)
  } catch (err) {
    next(err)
  }
}

export const updateAdminProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }
    const { title, description, stack, achievements, github } = req.body
    project.title = title || project.title
    project.description = description || project.description
    project.stack = stack || project.stack
    project.achievements = achievements || project.achievements
    project.github = github || project.github
    await project.save()
    res.json(project)
  } catch (err) {
    next(err)
  }
}

export const deleteAdminProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }
    await project.deleteOne()
    res.json({ message: 'Project deleted' })
  } catch (err) {
    next(err)
  }
}

export const getAdminContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean()
    res.json(contacts)
  } catch (err) {
    next(err)
  }
}
