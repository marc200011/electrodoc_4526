import React from 'react'

function formatMessage(text) {
  if (!text) return ''
  let html = text
  html = html.replace(/\[DANGER-IMMEDIAT\]/g,
    '<span class="badge danger">🔴 DANGER IMMÉDIAT</span>')
  html = html.replace(/\[URGENT\]/g,
    '<span class="badge urgent">🟠 INTERVENTION URGENTE</span>')
  html = html.replace(/\[PEUT-ATTENDRE\]/g,
    '<span class="badge wait">🟢 PEUT ATTENDRE</span>')
  html = html.replace(/AFFICHER_FORMULAIRE_RDV/g, '')
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\n/g, '<br/>')
  return html
}

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user'

  return (
    <div style={{
      display: 'flex',
      gap: 10,
      flexDirection: isUser ? 'row-reverse' : 'row',
      animation: 'slideIn 0.35s cubic-bezier(0.34,1.4,0.64,1)'
    }}>
      <style>{`
        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 4px 10px; border-radius: 20px;
          font-size: 12px; font-weight: 600;
          margin: 8px 0 4px; letter-spacing: 0.3px;
        }
        .badge.danger {
          background: rgba(255,71,87,0.15);
          border: 1px solid rgba(255,71,87,0.3);
          color: #ff4757;
        }
        .badge.urgent {
          background: rgba(255,165,82,0.15);
          border: 1px solid rgba(255,165,82,0.3);
          color: #ffa552;
        }
        .badge.wait {
          background: rgba(6,214,160,0.12);
          border: 1px solid rgba(6,214,160,0.25);
          color: #06d6a0;
        }
      `}</style>

      {/* Avatar */}
      <div style={{
        width: 34, height: 34, borderRadius: 10,
        flexShrink: 0, marginTop: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16,
        background: isUser
          ? 'linear-gradient(135deg, var(--blue-mid), var(--blue))'
          : 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
        boxShadow: isUser ? 'none' : '0 0 12px rgba(0,200,255,0.25)'
      }}>
        {isUser ? '👤' : '⚡'}
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: '82%',
        padding: '13px 16px',
        borderRadius: 16,
        borderTopRightRadius: isUser ? 4 : 16,
        borderTopLeftRadius: isUser ? 16 : 4,
        fontSize: 14.5,
        lineHeight: 1.65,
        background: isUser
          ? 'linear-gradient(135deg, var(--blue-bright), var(--blue-mid))'
          : 'var(--glass)',
        border: isUser ? 'none' : '1px solid var(--glass-border)',
        color: 'var(--white)',
        backdropFilter: isUser ? 'none' : 'blur(8px)',
        boxShadow: isUser ? '0 4px 16px rgba(45,114,232,0.3)' : 'none'
      }}
        dangerouslySetInnerHTML={{ __html: formatMessage(content) }}
      />
    </div>
  )
}
