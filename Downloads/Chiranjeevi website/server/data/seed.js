import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Project from '../models/Project.js'
import Experience from '../models/Experience.js'
dotenv.config()

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio'

const projects = [
  {
    title: 'Three-Tier AWS Cloud Application',
    description: 'Built a scalable three-tier architecture with presentation, application, and data layers across multiple AZs. Implemented Jenkins CI/CD, load balancing, and caching for reliability.',
    stack: ['AWS EC2', 'AWS RDS', 'AWS S3', 'Jenkins', 'NGINX'],
    achievements: ['Multi-AZ fault tolerance', 'Optimized response with cache strategy'],
    github: 'https://github.com/Chiranjeevi-AR/three-tier-aws',
  },
  {
    title: 'DevOps Automation Project',
    description: 'Designed end-to-end CI/CD automation with Jenkins, Docker, Kubernetes, and ArgoCD. Built monitoring with Prometheus + Grafana and rollback safety flows.',
    stack: ['Jenkins', 'Docker', 'Kubernetes', 'ArgoCD', 'Prometheus', 'Grafana'],
    achievements: ['Automated rollback and observability', 'Improved deployment consistency'],
    github: 'https://github.com/Chiranjeevi-AR/devops-automation',
  },
  {
    title: 'Hospital Appointment Management System',
    description: 'Implemented a Django appointment platform with secure RBAC and PostgreSQL. Deployed on AWS EC2 and NGINX for production readiness.',
    stack: ['Django', 'PostgreSQL', 'NGINX', 'AWS EC2'],
    achievements: ['Secure role-based workflows', 'Scalable EC2-hosted deployment'],
    github: 'https://github.com/Chiranjeevi-AR/hospital-appointment',
  },
  {
    title: 'Internship Management Platform (MERN)',
    description: 'Engineered an internship platform with role-based student/admin flows, request tracking, and real-time updates using MERN stack.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    achievements: ['Smooth API/frontend integration', 'Improved request workflow efficiency'],
    github: 'https://github.com/Chiranjeevi-AR/internship-management',
  },
  {
    title: 'Microservices Deployment with Kubernetes Ingress',
    description: 'Architected microservices in Docker + Kubernetes with Kubernetes Ingress for secure, scalable routing between services.',
    stack: ['Docker', 'Kubernetes', 'Ingress', 'CI/CD'],
    achievements: ['Scalable service deployment', 'Robust routing and service discovery'],
    github: 'https://github.com/Chiranjeevi-AR/k8s-microservices',
  },
]

const experienceData = [
  {
    title: 'DevOps Intern',
    company: 'Starkzapp Technologies',
    period: 'Jun 2024 - Aug 2024',
    details: ['Supported Jenkins CI/CD pipelines', 'Managed Docker images and AWS monitoring setup', 'Introduced lambda-based alert automation'],
  },
  {
    title: 'Software Intern',
    company: 'Tally Solutions',
    period: 'Jan 2024 - Apr 2024',
    details: ['Built backend flows and unit tests', 'Contributed to deployment scripts and code quality checks'],
  },
]

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('Connected to MongoDB for seeding')
    await Project.deleteMany({})
    await Experience.deleteMany({})
    await Project.insertMany(projects)
    await Experience.insertMany(experienceData)
    console.log('Seeded projects and experience successfully')
    process.exit(0)
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

seed()
