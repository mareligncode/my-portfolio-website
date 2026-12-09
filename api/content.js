import { applyCors, requireAdmin } from './_lib/auth.js'
import { getDb } from './_lib/db.js'

const COLLECTION = 'site_content'
const DOC_ID = 'portfolio'

/**
 * Portfolio Content CMS API
 * GET    /api/content -> Public: returns saved portfolio content (or null if not seeded/configured)
 * PUT    /api/content -> Admin: saves/updates portfolio content in MongoDB
 * DELETE /api/content -> Admin: resets saved content back to code defaults
 */
export default async function handler(req, res) {
  applyCors(res, 'GET,OPTIONS,PUT,DELETE')
  if (req.method === 'OPTIONS') return res.status(200).end()

  try {
    const db = await getDb()

    if (req.method === 'GET') {
      if (!db) {
        return res.status(200).json({
          configured: false,
          content: null,
        })
      }

      const doc = await db.collection(COLLECTION).findOne({ _id: DOC_ID })
      return res.status(200).json({
        configured: true,
        updatedAt: doc?.updatedAt || null,
        content: doc?.content || null,
      })
    }

    // All mutating routes require admin JWT
    const admin = requireAdmin(req)
    if (!admin) {
      return res.status(401).json({ error: 'Unauthorized. Please sign in as admin.' })
    }

    if (!db) {
      return res.status(500).json({
        error: 'MONGODB_URI_MISSING',
        message: 'MONGODB_URI is not configured in environment variables.',
      })
    }

    if (req.method === 'PUT') {
      const { content } = req.body || {}
      if (!content || typeof content !== 'object') {
        return res.status(400).json({ error: 'Valid content payload is required.' })
      }

      const updatedAt = new Date().toISOString()
      await db.collection(COLLECTION).updateOne(
        { _id: DOC_ID },
        {
          $set: {
            content,
            updatedAt,
            updatedBy: admin.username,
          },
        },
        { upsert: true }
      )

      return res.status(200).json({
        success: true,
        updatedAt,
        content,
      })
    }

    if (req.method === 'DELETE') {
      await db.collection(COLLECTION).deleteOne({ _id: DOC_ID })
      return res.status(200).json({ success: true, reset: true })
    }

    return res.status(405).json({ error: 'Method Not Allowed' })
  } catch (error) {
    console.error('Content API error:', error)
    return res.status(500).json({
      error: 'CONTENT_API_ERROR',
      message: error.message || 'Failed to access portfolio content.',
    })
  }
}
