import { applyCors, requireAdmin, safeCompare, signToken } from './_lib/auth.js'

/**
 * Admin Authentication API
 * POST /api/auth -> Verify credentials & issue JWT
 * GET  /api/auth -> Check current JWT session & environment readiness
 */
export default async function handler(req, res) {
  applyCors(res, 'GET,OPTIONS,POST')
  if (req.method === 'OPTIONS') return res.status(200).end()

  const adminUser = (process.env.ADMIN_USERNAME || 'admin').trim()
  const adminPass = process.env.ADMIN_PASSWORD ? process.env.ADMIN_PASSWORD.trim() : ''

  if (req.method === 'GET') {
    const user = requireAdmin(req)
    return res.status(200).json({
      authenticated: Boolean(user),
      user: user ? { username: user.username } : null,
      envStatus: {
        adminConfigured: Boolean(adminPass),
        mongoConfigured: Boolean(process.env.MONGODB_URI),
        cloudinaryConfigured: Boolean(
          process.env.CLOUDINARY_CLOUD_NAME &&
            process.env.CLOUDINARY_API_KEY &&
            process.env.CLOUDINARY_API_SECRET
        ),
      },
    })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  if (!adminPass) {
    return res.status(500).json({
      error: 'ADMIN_PASSWORD_MISSING',
      message: 'ADMIN_PASSWORD is not configured in environment variables.',
    })
  }

  const { username, password } = req.body || {}
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' })
  }

  if (!safeCompare(username.trim(), adminUser) || !safeCompare(password, adminPass)) {
    return res.status(401).json({ error: 'Invalid username or password.' })
  }

  const token = signToken({ username: adminUser, role: 'admin' })
  return res.status(200).json({
    token,
    user: { username: adminUser },
  })
}
