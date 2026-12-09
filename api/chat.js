import { GoogleGenerativeAI } from '@google/generative-ai'

/**
 * Serverless API handler for Vercel / Netlify / Node.js
 * Endpoint: POST /api/chat (or GET /api/chat for diagnostics)
 */
export default async function handler(req, res) {
  // 1. Enable CORS for all environments
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  // 2. Read and sanitize API keys (Groq preferred, Gemini fallback)
  const rawGroqKey =
    process.env.GROQ_API_KEY ||
    process.env.grokapikey ||
    process.env.GROK_API_KEY ||
    process.env.VITE_GROQ_API_KEY ||
    ''
  const groqKey = rawGroqKey.replace(/^["'\s]+|["'\s]+$/g, '').trim()
  const hasGroqKey = Boolean(groqKey && groqKey.length > 10)

  const rawKey =
    process.env.GEMINI_API_KEY ||
    process.env.VITE_GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ''

  const apiKey = rawKey.replace(/^["'\s]+|["'\s]+$/g, '').trim()
  const hasValidKey = Boolean(apiKey && apiKey !== 'your_gemini_api_key_here')

  // 3. GET request: Diagnostics & Health check endpoint
  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'online',
      service: 'Marelign Portfolio AI Assistant',
      groqConfigured: hasGroqKey,
      groqKeyPreview: hasGroqKey
        ? `${groqKey.substring(0, 4)}...${groqKey.substring(groqKey.length - 4)}`
        : 'missing',
      apiKeyConfigured: hasValidKey || hasGroqKey,
      keyPreview: hasValidKey
        ? `${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}`
        : 'missing',
      environment: process.env.NODE_ENV || 'production',
      message: hasGroqKey
        ? 'Groq API key is connected on the server!'
        : hasValidKey
          ? 'Gemini API key is connected on the server!'
          : 'No AI key detected. Add GROQ_API_KEY (or GEMINI_API_KEY) to Vercel Environment Variables and Redeploy.',
    })
  }

  // 4. POST request: AI Chat generation
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  if (!hasGroqKey && !hasValidKey) {
    return res.status(500).json({
      error: 'AI_API_KEY_MISSING',
      message:
        'AI is not connected. GROQ_API_KEY (or GEMINI_API_KEY) is missing in Vercel Environment Variables. Redeploy after adding it.',
    })
  }

  try {
    const { message, context, history = [] } = req.body

    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }

    const contextText = (context || [])
      .map((item, i) => `[Item ${i + 1} - ${item.category}]:\n${item.content}`)
      .join('\n\n')

    const systemPrompt = `You are "Marelign AI", the official intelligent portfolio AI assistant for Marelign Yimer (Full-Stack Software Engineer & AI Developer).

YOUR MISSION:
Answer the user's SPECIFIC question in detail, accurately, dynamically, and enthusiastically based ONLY on Marelign's verified portfolio knowledge provided below.

CRITICAL INSTRUCTIONS FOR DYNAMIC & TAILORED ANSWERS:
1. DO NOT give a generic copy-pasted response. Address the user's specific prompt directly (e.g. if asked about Golang, explain his Golang microservices work; if asked about CGPA, explain his 3.65 CGPA at BDU; if asked about Hackathon, explain the 1st Place win in 2026).
2. ALWAYS structure your response using this elegant layout format:

Here is what I found in Marelign's profile:

**[Relevant Subject Title, e.g., Certifications & Honors / Golang Backend Expertise / Vector Advert ERP Details / Academic Credentials]:**

1. **[Key Point / Sub-topic]**: [In-depth, detailed explanation addressing the user's prompt]
2. **[Key Point / Sub-topic]**: [In-depth, detailed explanation]
3. **[Key Point / Sub-topic]**: [In-depth, detailed explanation]

*Feel free to ask more specific questions about his projects, skills, education, or contact details!*

3. STRICT GROUNDING RULES:
- Use ONLY verified portfolio facts from below. Never hallucinate fake companies, dates, or grades.
- Key facts to keep handy: 3+ years experience, BSc in Computer Science from Bahir Dar University (CGPA 3.65/4.00, Exit Exam 78%), 1st Place Winner at BDU Computing Association AI Hackathon (2026), 3-Month Training at Demera Percipio Tech (Dec 2025), MERN Certification from Codveda (Nov 2025), Vector Advert ERP (Live), Amazon Ethiopia (Golang/Gin/Kafka), Ethiopian Student AI Assistant (LangChain/LangGraph), and FarmLink Ethiopia.

--- VERIFIED PORTFOLIO KNOWLEDGE ---
${contextText}
-----------------------------------

Previous Chat History:
${history.map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}`).join('\n')}

User Query: ${message}`

    let reply = null
    let groqError = null
    let lastError = null

    // 5A. Try Groq API first (ultra-fast OpenAI-compatible inference)
    if (hasGroqKey) {
      const groqModels = [
        'openai/gpt-oss-120b',
        'openai/gpt-oss-20b',
        'qwen/qwen3.8-27b',
        'llama-3.3-70b-versatile',
        'llama-3.1-8b-instant',
      ]
      for (const modelName of groqModels) {
        try {
          const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${groqKey}`,
            },
            body: JSON.stringify({
              model: modelName,
              temperature: 0.4,
              max_tokens: 900,
              messages: [
                { role: 'system', content: systemPrompt },
                ...history
                  .filter((h) => h && h.text)
                  .map((h) => ({
                    role: h.role === 'user' ? 'user' : 'assistant',
                    content: h.text,
                  })),
                { role: 'user', content: message },
              ],
            }),
          })
          const groqData = await groqRes.json()
          if (!groqRes.ok) {
            throw new Error(groqData?.error?.message || `Groq HTTP ${groqRes.status}`)
          }
          const text = groqData?.choices?.[0]?.message?.content?.trim()
          if (text) {
            reply = text
            break
          }
        } catch (err) {
          console.warn(`Groq model ${modelName} failed:`, err.message)
          groqError = err.message
          lastError = err
        }
      }
    }

    // 5B. Fallback to Gemini if Groq didn't return a reply
    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
    ]

    if (!reply && hasValidKey && apiKey.startsWith('AQ.')) {
      // Vertex AI Express Mode key (AQ.*)
      const apiVersions = ['v1', 'v1beta1']
      for (const modelName of modelsToTry) {
        if (reply) break
        for (const version of apiVersions) {
          try {
            const endpoint = `https://aiplatform.googleapis.com/${version}/publishers/google/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`
            const vertexRes = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: systemPrompt }] }],
              }),
            })
            const vertexData = await vertexRes.json()
            if (!vertexRes.ok) {
              throw new Error(vertexData?.error?.message || `Vertex AI HTTP ${vertexRes.status}`)
            }
            const text = vertexData?.candidates?.[0]?.content?.parts
              ?.map((p) => p.text || '')
              .join('')
              .trim()
            if (text) {
              reply = text
              break
            }
          } catch (err) {
            console.warn(`Vertex ${version} model ${modelName} failed:`, err.message)
            lastError = err
          }
        }
      }
    } else if (!reply && hasValidKey) {
      // Standard Google AI Studio key (AIzaSy*)
      const genAI = new GoogleGenerativeAI(apiKey)
      for (const modelName of modelsToTry) {
        try {
          const model = genAI.getGenerativeModel({ model: modelName })
          const result = await model.generateContent(systemPrompt)
          const response = await result.response
          reply = response.text()
          if (reply) break
        } catch (err) {
          console.warn(`Model ${modelName} failed:`, err.message)
          lastError = err
        }
      }
    }

    if (!reply) {
      return res.status(500).json({
        error: hasGroqKey ? 'AI_GENERATION_FAILED' : 'GEMINI_GENERATION_FAILED',
        groqConfigured: hasGroqKey,
        groqError,
        message: groqError || lastError?.message || 'Failed to generate AI response.',
      })
    }

    return res.status(200).json({ reply })
  } catch (error) {
    console.error('Serverless chat handler error:', error)
    return res.status(500).json({
      error: 'GEMINI_GENERATION_FAILED',
      message: error.message || 'AI failed to generate a response from Gemini.',
    })
  }
}
