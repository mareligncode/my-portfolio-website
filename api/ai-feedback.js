import { applyCors, requireAdmin } from './_lib/auth.js'
import { getDb } from './_lib/db.js'

const COLLECTION = 'ai_feedback'

/**
 * AI Assistant Feedback API
 * POST   /api/ai-feedback -> Public: records or updates a user's like/dislike on an AI response
 * GET    /api/ai-feedback -> Admin: returns all recorded AI feedback + summary counts
 * DELETE /api/ai-feedback -> Admin: deletes one entry (?id=...) or all (?all=true)
 */
export default async function handler(req, res) {
  applyCors(res, 'GET,POST,DELETE,OPTIONS')
  if (req.method === 'OPTIONS') return res.status(200).end()

  try {
    const db = await getDb()

    if (req.method === 'POST') {
      const { messageId, question = '', response = '', rating, reason = '', sources = [] } = req.body || {}
      if (!messageId || typeof messageId !== 'string') {
        return res.status(400).json({ error: 'messageId is required.' })
      }
      if (rating !== 'like' && rating !== 'dislike' && rating !== null && rating !== 'none') {
        return res.status(400).json({ error: 'rating must be "like", "dislike", or null.' })
      }

      if (!db) {
        return res.status(200).json({ stored: false, reason: 'MONGODB_URI_MISSING' })
      }

      if (rating === null || rating === 'none') {
        await db.collection(COLLECTION).deleteOne({ messageId })
        return res.status(200).json({ success: true, removed: true })
      }

      const now = new Date().toISOString()
      const cleanReason = rating === 'dislike' ? String(reason || '').trim().slice(0, 1000) : ''
      await db.collection(COLLECTION).updateOne(
        { messageId },
        {
          $set: {
            messageId,
            question: String(question).slice(0, 2000),
            response: String(response).slice(0, 8000),
            rating,
            reason: cleanReason,
            sources: Array.isArray(sources) ? sources.slice(0, 10) : [],
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      )

      return res.status(200).json({ success: true, rating, reason: cleanReason, updatedAt: now })
    }

    // Admin-only routes
    const admin = requireAdmin(req)
    if (!admin) {
      return res.status(401).json({ error: 'Unauthorized. Please sign in as admin.' })
    }

    if (!db) {
      return res.status(200).json({
        configured: false,
        items: [],
        stats: { total: 0, likes: 0, dislikes: 0 },
      })
    }

    if (req.method === 'GET') {
      const items = await db
        .collection(COLLECTION)
        .find({})
        .sort({ updatedAt: -1 })
        .limit(200)
        .toArray()

      const likes = items.filter((i) => i.rating === 'like').length
      const dislikes = items.filter((i) => i.rating === 'dislike').length

      return res.status(200).json({
        configured: true,
        items,
        stats: {
          total: items.length,
          likes,
          dislikes,
        },
      })
    }

    if (req.method === 'DELETE') {
      const { id, all } = req.query || {}
      if (all === 'true') {
        await db.collection(COLLECTION).deleteMany({})
        return res.status(200).json({ success: true, cleared: true })
      }
      if (!id) {
        return res.status(400).json({ error: 'Provide ?id=<messageId> or ?all=true.' })
      }
      await db.collection(COLLECTION).deleteOne({ messageId: String(id) })
      return res.status(200).json({ success: true, deletedId: id })
    }

    return res.status(405).json({ error: 'Method Not Allowed' })
  } catch (error) {
    console.error('AI Feedback API error:', error)
    return res.status(500).json({
      error: 'AI_FEEDBACK_ERROR',
      message: error.message || 'Failed to handle AI feedback.',
    })
  }
}
