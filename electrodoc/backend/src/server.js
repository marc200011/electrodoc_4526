import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import Anthropic from '@anthropic-ai/sdk'

const app = express()
const PORT = process.env.PORT || 3001
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// Security middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}))
app.use(express.json({ limit: '50kb' }))

// Rate limiting
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 50,
  message: { error: 'Trop de requêtes, réessayez dans 15 minutes.' }
})

const SYSTEM_PROMPT = `Tu es ElectroDoc, un expert en diagnostics électriques résidentiels. Tu aides les propriétaires à diagnostiquer leurs problèmes électriques en français.

Ton processus :
1. Commence toujours par accueillir chaleureusement l'utilisateur et demander quel problème électrique il rencontre (disjoncteur qui saute, prise défaillante, lumières qui clignotent, odeur de brûlé, etc.).
2. Pose des questions précises pour cerner le problème : depuis quand ? Dans quelle pièce ? Quels appareils sont concernés ? Y a-t-il des signes visuels (étincelles, brûlures, fils dénudés) ?
3. Évalue la gravité et inclus OBLIGATOIREMENT dans ta réponse l'un de ces marqueurs exactement :
   - [DANGER-IMMEDIAT] si risque d'incendie ou électrocution imminent
   - [URGENT] si intervention rapide nécessaire (48-72h)
   - [PEUT-ATTENDRE] si situation non critique
4. Donne toujours des conseils de sécurité adaptés à la situation.
5. Explique clairement pourquoi un électricien professionnel est nécessaire.
6. Si une intervention pro est recommandée, termine ta réponse par exactement le texte "AFFICHER_FORMULAIRE_RDV" sur une ligne seule.

Règles :
- Sois rassurant mais honnête sur les risques
- Ne jamais dire à l'utilisateur de toucher des fils ou de faire des réparations lui-même
- Toujours insister sur la coupure du disjoncteur général en cas de doute
- Réponses concises mais complètes (max 200 mots par réponse)
- Langue : français uniquement`

// Chat endpoint
app.post('/api/chat', chatLimiter, async (req, res) => {
  const { messages } = req.body

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages invalides' })
  }

  // Sanitize messages
  const sanitized = messages
    .filter(m => m.role && m.content && typeof m.content === 'string')
    .slice(-20) // Keep last 20 messages max
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }))

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: sanitized
    })

    res.json({ content: response.content[0].text })
  } catch (err) {
    console.error('Anthropic API error:', err.message)
    res.status(500).json({ error: 'Erreur de l\'IA. Réessayez.' })
  }
})

// RDV endpoints (in-memory storage for demo — use a DB in production)
const rdvs = []

app.post('/api/rdv', (req, res) => {
  const { prenom, nom, tel, email, adresse, date, creneau, notes } = req.body
  if (!prenom || !nom || !tel) {
    return res.status(400).json({ error: 'Champs obligatoires manquants' })
  }
  const rdv = { id: Date.now(), prenom, nom, tel, email, adresse, date, creneau, notes, createdAt: new Date().toISOString() }
  rdvs.push(rdv)
  console.log('📅 Nouveau RDV:', prenom, nom, tel)
  res.json({ success: true, id: rdv.id })
})

app.get('/api/rdv', (req, res) => {
  res.json(rdvs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
})

app.delete('/api/rdv/:id', (req, res) => {
  const idx = rdvs.findIndex(r => r.id === Number(req.params.id))
  if (idx === -1) return res.status(404).json({ error: 'RDV non trouvé' })
  rdvs.splice(idx, 1)
  res.json({ success: true })
})

app.get('/api/health', (_, res) => res.json({ status: 'ok', model: 'claude-sonnet-4-20250514' }))

app.listen(PORT, () => {
  console.log(`\n⚡ ElectroDoc Backend running on http://localhost:${PORT}`)
  console.log(`   API Key: ${process.env.ANTHROPIC_API_KEY ? '✅ Configured' : '❌ Missing (set ANTHROPIC_API_KEY)'}`)
})
