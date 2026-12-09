import crypto from 'node:crypto'
import { applyCors, requireAdmin } from './_lib/auth.js'

/**
 * Signed Cloudinary Upload API
 * GET  /api/upload -> Check Cloudinary configuration status
 * POST /api/upload -> Admin-only: uploads base64 image or PDF to Cloudinary
 */
export default async function handler(req, res) {
  applyCors(res, 'GET,OPTIONS,POST')
  if (req.method === 'OPTIONS') return res.status(200).end()

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (req.method === 'GET') {
    return res.status(200).json({
      configured: Boolean(cloudName && apiKey && apiSecret),
    })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const admin = requireAdmin(req)
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized. Please sign in as admin.' })
  }

  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(500).json({
      error: 'CLOUDINARY_NOT_CONFIGURED',
      message: 'CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are required.',
    })
  }

  try {
    const { fileData, folder = 'portfolio', resourceType = 'auto' } = req.body || {}
    if (!fileData || typeof fileData !== 'string') {
      return res.status(400).json({ error: 'fileData (base64 data URI) is required.' })
    }

    const timestamp = Math.floor(Date.now() / 1000)
    const cleanFolder = String(folder).replace(/[^a-zA-Z0-9_/-]/g, '') || 'portfolio'

    // Cloudinary signature: sorted params joined with & + api_secret, hashed with SHA-1
    const paramsToSign = `folder=${cleanFolder}&timestamp=${timestamp}${apiSecret}`
    const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex')

    const form = new FormData()
    form.append('file', fileData)
    form.append('api_key', apiKey)
    form.append('timestamp', String(timestamp))
    form.append('folder', cleanFolder)
    form.append('signature', signature)

    const allowedResourceType = ['image', 'raw', 'auto'].includes(resourceType) ? resourceType : 'auto'
    const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/${allowedResourceType}/upload`

    const uploadRes = await fetch(endpoint, {
      method: 'POST',
      body: form,
    })

    const data = await uploadRes.json()
    if (!uploadRes.ok) {
      return res.status(uploadRes.status).json({
        error: 'CLOUDINARY_UPLOAD_FAILED',
        message: data?.error?.message || 'Cloudinary upload failed.',
      })
    }

    return res.status(200).json({
      url: data.secure_url,
      publicId: data.public_id,
      resourceType: data.resource_type,
      format: data.format,
      bytes: data.bytes,
    })
  } catch (error) {
    console.error('Cloudinary upload error:', error)
    return res.status(500).json({
      error: 'UPLOAD_ERROR',
      message: error.message || 'Unexpected error during upload.',
    })
  }
}
