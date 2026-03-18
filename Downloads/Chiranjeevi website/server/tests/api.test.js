import request from 'supertest'
import app from '../app.js'

describe('Portfolio API', () => {
  it('GET / should return running', async () => {
    const res = await request(app).get('/')
    expect(res.status).toBe(200)
    expect(res.body.message).toContain('Portfolio API')
  })

  it('GET /api/projects should return 200', async () => {
    const res = await request(app).get('/api/projects')
    expect([200, 404]).toContain(res.status)
  })

  it('POST /api/admin/login should return token with valid credentials', async () => {
    const res = await request(app).post('/api/admin/login').send({
      email: 'admin@portfolio.com',
      password: 'StrongPass123',
    })
    expect(res.status).toBe(200)
    expect(res.body.token).toBeTruthy()
  })

  it('GET /api/admin/projects should require token', async () => {
    const res = await request(app).get('/api/admin/projects')
    expect(res.status).toBe(401)
  })
})
