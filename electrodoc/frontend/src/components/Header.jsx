import React from 'react'

export default function Header({ page, setPage }) {
  return (
    <header style={{
      padding: '14px 24px',
      background: 'rgba(10,22,40,0.97)',
      borderBottom: '1px solid var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      backdropFilter: 'blur(12px)',
      zIndex: 100,
      flexShrink: 0,
      position: 'relative'
    }}>
      {/* Glow top */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '300px', height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)',
        opacity: 0.6
      }} />

      <div style={{
        width: 40, height: 40,
        background: 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
        borderRadius: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20,
        boxShadow: '0 0 20px rgba(0,200,255,0.3)',
        flexShrink: 0
      }}>⚡</div>

      <div>
        <div style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 20, fontWeight: 800,
          background: 'linear-gradient(135deg, var(--white) 0%, var(--cyan) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>ElectroDoc</div>
        <div style={{ fontSize: 11, color: 'var(--white-soft)', opacity: 0.6, fontWeight: 300 }}>
          Diagnostic électrique intelligent
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
        {[
          { id: 'chat', label: '💬 Diagnostic' },
          { id: 'history', label: '📋 Rendez-vous' }
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              border: page === id ? '1px solid var(--cyan)' : '1px solid var(--glass-border)',
              background: page === id ? 'rgba(0,200,255,0.12)' : 'transparent',
              color: page === id ? 'var(--cyan)' : 'var(--white-soft)',
              cursor: 'pointer',
              fontSize: 13,
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: page === id ? 600 : 400,
              transition: 'all 0.2s'
            }}
          >{label}</button>
        ))}
      </nav>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        background: 'rgba(6,214,160,0.1)',
        border: '1px solid rgba(6,214,160,0.2)',
        borderRadius: 20, padding: '5px 12px',
        fontSize: 12, color: 'var(--green)', fontWeight: 500
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--green)',
          animation: 'blink 2s ease-in-out infinite'
        }} />
        IA active
      </div>
    </header>
  )
}
