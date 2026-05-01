import React, { useState, useRef, useEffect, useCallback } from 'react'
import MessageBubble from '../components/MessageBubble.jsx'
import RDVForm from '../components/RDVForm.jsx'
import { sendChat, QUICK_REPLIES } from '../services/chatService.js'

const WELCOME = `Bonjour et bienvenue sur **ElectroDoc** ! 👋

Je suis votre assistant expert en diagnostics électriques. Je suis là pour vous aider à identifier et évaluer votre problème électrique, puis vous guider vers la meilleure solution.

⚠️ **Important** : En cas de risque immédiat (odeur de brûlé, étincelles, fils dénudés), coupez immédiatement votre **disjoncteur général** avant tout.

Quel problème électrique rencontrez-vous aujourd'hui ?`

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: WELCOME }
  ])
  const [showChips, setShowChips] = useState(true)
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const historyRef = useRef([])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, showForm, loading])

  const submit = useCallback(async (text) => {
    if (!text.trim() || loading) return
    setShowChips(false)
    setInput('')

    const userMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    historyRef.current = [...historyRef.current, userMsg]
    setLoading(true)

    try {
      const reply = await sendChat(historyRef.current)
      const assistantMsg = { role: 'assistant', content: reply }
      setMessages(prev => [...prev, assistantMsg])
      historyRef.current = [...historyRef.current, assistantMsg]

      if (reply.includes('AFFICHER_FORMULAIRE_RDV')) {
        setTimeout(() => setShowForm(true), 400)
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `❌ Erreur de connexion : ${err.message}. Vérifiez votre connexion et réessayez.`
      }])
    } finally {
      setLoading(false)
    }
  }, [loading])

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit(input)
    }
  }

  function resetChat() {
    setMessages([{ role: 'assistant', content: WELCOME }])
    historyRef.current = []
    setShowChips(true)
    setShowForm(false)
    setInput('')
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(45,114,232,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(45,114,232,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed', top: -200, right: -200, width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(0,200,255,0.07) 0%, transparent 70%)',
        borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        animation: 'pulse 8s ease-in-out infinite'
      }} />

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '24px 16px',
        position: 'relative', zIndex: 5
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>

          {messages.map((msg, i) => (
            <MessageBubble key={i} role={msg.role} content={msg.content} />
          ))}

          {/* Quick replies */}
          {showChips && !loading && (
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 8,
              paddingLeft: 44, animation: 'fadeIn 0.4s ease'
            }}>
              {QUICK_REPLIES.map(opt => (
                <button key={opt} onClick={() => submit(opt)} style={{
                  padding: '7px 14px', borderRadius: 20,
                  border: '1px solid var(--glass-border)',
                  background: 'var(--glass)',
                  color: 'var(--white-soft)',
                  fontSize: 13, cursor: 'pointer',
                  backdropFilter: 'blur(8px)',
                  fontFamily: 'DM Sans, sans-serif',
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => {
                    e.target.style.borderColor = 'var(--cyan)'
                    e.target.style.color = 'var(--cyan)'
                    e.target.style.background = 'rgba(0,200,255,0.08)'
                    e.target.style.transform = 'translateY(-1px)'
                  }}
                  onMouseLeave={e => {
                    e.target.style.borderColor = 'var(--glass-border)'
                    e.target.style.color = 'var(--white-soft)'
                    e.target.style.background = 'var(--glass)'
                    e.target.style.transform = 'none'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Typing indicator */}
          {loading && (
            <div style={{ display: 'flex', gap: 10, animation: 'slideIn 0.3s ease' }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
                boxShadow: '0 0 12px rgba(0,200,255,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0, marginTop: 2
              }}>⚡</div>
              <div style={{
                background: 'var(--glass)', border: '1px solid var(--glass-border)',
                borderRadius: 16, borderTopLeftRadius: 4, padding: '13px 18px',
                display: 'flex', gap: 5, alignItems: 'center'
              }}>
                {[0, 0.2, 0.4].map((delay, i) => (
                  <div key={i} style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: 'var(--blue-light)',
                    animation: `bounce 1.2s ease-in-out ${delay}s infinite`
                  }} />
                ))}
              </div>
            </div>
          )}

          {/* RDV Form */}
          {showForm && (
            <div style={{ display: 'flex', gap: 10, animation: 'slideIn 0.4s cubic-bezier(0.34,1.4,0.64,1)' }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0, marginTop: 2
              }}>⚡</div>
              <div style={{ flex: 1 }}>
                <RDVForm
                  prefillNote={messages.filter(m => m.role === 'user').map(m => m.content).join(' | ')}
                  onConfirm={(prenom) => {
                    setMessages(prev => [...prev, {
                      role: 'assistant',
                      content: `Parfait ${prenom} ! ✅ Votre demande a bien été enregistrée. Un électricien qualifié vous appellera rapidement.\n\nEn attendant, si la situation est dangereuse, n'hésitez pas à couper le **disjoncteur général**. 🔒`
                    }])
                  }}
                />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input zone */}
      <div style={{
        padding: '14px 16px 18px',
        background: 'rgba(10,22,40,0.97)',
        borderTop: '1px solid var(--glass-border)',
        backdropFilter: 'blur(12px)',
        position: 'relative', zIndex: 10
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', gap: 10, alignItems: 'flex-end' }}>

          {/* New chat button */}
          <button onClick={resetChat} title="Nouveau diagnostic" style={{
            width: 44, height: 44, borderRadius: 12,
            border: '1px solid var(--glass-border)',
            background: 'var(--glass)', color: 'var(--white-soft)',
            cursor: 'pointer', fontSize: 18, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--blue-bright)'; e.target.style.color = 'var(--white)' }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--glass-border)'; e.target.style.color = 'var(--white-soft)' }}
          >
            ↺
          </button>

          <textarea
            ref={inputRef}
            value={input}
            onChange={e => {
              setInput(e.target.value)
              e.target.style.height = 'auto'
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
            }}
            onKeyDown={handleKey}
            placeholder="Décrivez votre problème électrique…"
            rows={1}
            style={{
              flex: 1,
              background: 'var(--glass)',
              border: '1px solid var(--glass-border)',
              borderRadius: 14, padding: '12px 16px',
              color: 'var(--white)', fontSize: 14.5,
              fontFamily: 'DM Sans, sans-serif',
              resize: 'none', outline: 'none',
              lineHeight: 1.5, maxHeight: 120, overflowY: 'auto',
              transition: 'border-color 0.2s, box-shadow 0.2s'
            }}
            onFocus={e => {
              e.target.style.borderColor = 'var(--blue-bright)'
              e.target.style.boxShadow = '0 0 0 3px rgba(45,114,232,0.15)'
            }}
            onBlur={e => {
              e.target.style.borderColor = 'var(--glass-border)'
              e.target.style.boxShadow = 'none'
            }}
          />

          <button
            onClick={() => submit(input)}
            disabled={loading || !input.trim()}
            style={{
              width: 44, height: 44, borderRadius: 12,
              border: 'none',
              background: loading || !input.trim()
                ? 'rgba(45,114,232,0.3)'
                : 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
              color: 'white', cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
              boxShadow: '0 4px 14px rgba(45,114,232,0.4)',
              transition: 'all 0.2s'
            }}
          >
            {loading ? '⏳' : '➤'}
          </button>
        </div>

        <div style={{
          maxWidth: 720, margin: '8px auto 0',
          textAlign: 'center', fontSize: 11,
          color: 'var(--white-soft)', opacity: 0.4
        }}>
          ElectroDoc est un assistant IA — En cas d'urgence, appelez le 15 (SAMU) ou le 18 (Pompiers)
        </div>
      </div>
    </div>
  )
}
