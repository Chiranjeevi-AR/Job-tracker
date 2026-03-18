import nodemailer from 'nodemailer'
import Contact from '../models/Contact.js'

const isSmtpConfigured = () => {
  return (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.ADMIN_EMAIL
  )
}

const makeTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export const postContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required' })
    }

    const saved = new Contact({ name, email, message })
    await saved.save()

    let emailResult = 'Email not sent; SMTP not configured.'
    let emailSent = false

    if (isSmtpConfigured()) {
      const transporter = makeTransporter()
      const info = await transporter.sendMail({
        from: `${name} <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `Portfolio Contact from ${name}`,
        text: `You have a new message from ${name} (${email}):\n\n${message}`,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p><strong>Message:</strong></p><p>${message}</p>`,
      })
      emailSent = true
      emailResult = `Email sent: ${info.messageId}`
    }

    return res.status(201).json({
      message: 'Contact saved',
      emailSent,
      emailResult,
    })
  } catch (err) {
    return next(err)
  }
}

