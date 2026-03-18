import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  stack: [String],
  achievements: [String],
  github: String,
})

export default mongoose.model('Project', projectSchema)
