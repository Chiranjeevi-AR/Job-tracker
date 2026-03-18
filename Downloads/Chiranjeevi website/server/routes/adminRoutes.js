import express from 'express'
import {
  loginAdmin,
  getAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
  getAdminContacts,
} from '../controllers/adminController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()
router.post('/login', loginAdmin)
router.get('/projects', protect, getAdminProjects)
router.post('/projects', protect, createAdminProject)
router.put('/projects/:id', protect, updateAdminProject)
router.delete('/projects/:id', protect, deleteAdminProject)
router.get('/contacts', protect, getAdminContacts)

export default router
