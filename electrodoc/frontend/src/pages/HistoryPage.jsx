import React, { useState, useEffect } from 'react'

function getSeverityFromNotes(notes) {
  if (!notes) return { label: 'Non défini', color: 'var(--white-soft)' }
  const n = notes.toLowerCase()
  if (n.includes('danger') || n.includes('incendie') || n.includes('brûlé') || n.includes('electrocution'))
    return { label: '🔴 Danger immédiat', color: '#ff4757' }
  if (n.includes('urgent') || n.includes('disjoncteur') || n.includes('court-circuit'))
    return { label: '🟠 Urgent', color: '#ffa552' }
  return { label: '🟢 Peut attendre', color: '#06d6a0' }
}

export default function HistoryPage() {
  const [rdvs, setRdvs] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('electrodoc_rdvs') || '[]')
    setRdvs(stored.reverse())
  }, [])

  function deleteRdv(id) {
    const updated = rdvs.filter(r => r.id !== id)
    setRdvs(updated)
    localStorage.setItem('electrodoc_rdvs', JSON.stringify([...updated].reverse()))
    if (selected?.id === id) setSelected(null)
  }

  return (
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(45,114,232,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(45,114,232,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px', pointerEvents: 'none'
      }} />

      {/* Sidebar list */}
      <div style={{
        width: 320, borderRight: '1px solid var(--glass-border)',
        overflowY: 'auto', padding: 20,
        background: 'rgba(10,22,40,0.6)', backdropFilter: 'blur(8px)',
        position: 'relative', zIndex: 5, flexShrink: 0
      }}>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontSize: 18,
          marginBottom: 16, color: 'var(--white)',
          display: 'flex', alignItems: 'center', gap: 8
        }}>
          📋 Rendez-vous
          <span style={{
            background: 'var(--glass)', border: '1px solid var(--glass-border)',
            borderRadius: 20, padding: '2px 8px',
            fontSize: 12, color: 'var(--white-soft)', fontWeight: 400
          }}>{rdvs.length}</span>
        </h2>

        {rdvs.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '40px 20px',
            color: 'var(--white-soft)', opacity: 0.5
          }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
            <div style={{ fontSize: 14 }}>Aucun rendez-vous</div>
            <div style={{ fontSize: 12, marginTop: 6 }}>Les demandes apparaîtront ici</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rdvs.map(rdv => {
              const sev = getSeverityFromNotes(rdv.notes)
              const isSelected = selected?.id === rdv.id
              return (
                <div
                  key={rdv.id}
                  onClick={() => setSelected(rdv)}
                  style={{
                    padding: '12px 14px', borderRadius: 12,
                    border: isSelected ? '1px solid var(--blue-bright)' : '1px solid var(--glass-border)',
                    background: isSelected ? 'rgba(45,114,232,0.12)' : 'var(--glass)',
                    cursor: 'pointer', transition: 'all 0.2s',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>
                      {rdv.prenom} {rdv.nom}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--white-soft)', opacity: 0.5 }}>
                      {new Date(rdv.createdAt).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--white-soft)', opacity: 0.7, marginBottom: 6 }}>
                    📞 {rdv.tel}
                  </div>
                  <div style={{ fontSize: 11, color: sev.color, fontWeight: 500 }}>
                    {sev.label}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Detail panel */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 32, position: 'relative', zIndex: 5 }}>
        {selected ? (
          <div style={{ maxWidth: 600, animation: 'slideIn 0.3s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
              <div>
                <h2 style={{
                  fontFamily: 'Syne, sans-serif', fontSize: 24,
                  marginBottom: 4
                }}>
                  {selected.prenom} {selected.nom}
                </h2>
                <div style={{ fontSize: 13, color: 'var(--white-soft)', opacity: 0.6 }}>
                  Demande du {new Date(selected.createdAt).toLocaleDateString('fr-FR', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                  })}
                </div>
              </div>
              <button
                onClick={() => deleteRdv(selected.id)}
                style={{
                  padding: '7px 14px', borderRadius: 8,
                  border: '1px solid rgba(255,71,87,0.3)',
                  background: 'rgba(255,71,87,0.1)',
                  color: '#ff4757', cursor: 'pointer',
                  fontSize: 13, fontFamily: 'DM Sans, sans-serif'
                }}
              >
                🗑 Supprimer
              </button>
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20
            }}>
              {[
                { label: 'Téléphone', value: selected.tel, icon: '📞' },
                { label: 'Email', value: selected.email || '—', icon: '✉️' },
                { label: 'Adresse', value: selected.adresse || '—', icon: '📍' },
                { label: 'Date souhaitée', value: selected.date ? new Date(selected.date).toLocaleDateString('fr-FR') : '—', icon: '📅' },
                { label: 'Créneau', value: selected.creneau || '—', icon: '🕐' },
                { label: 'Gravité estimée', value: getSeverityFromNotes(selected.notes).label, icon: '⚠️', color: getSeverityFromNotes(selected.notes).color }
              ].map(({ label, value, icon, color }) => (
                <div key={label} style={{
                  background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  borderRadius: 12, padding: '14px 16px', backdropFilter: 'blur(8px)'
                }}>
                  <div style={{ fontSize: 11, color: 'var(--white-soft)', opacity: 0.6, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {icon} {label}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: color || 'var(--white)' }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>

            {selected.notes && (
              <div style={{
                background: 'var(--glass)', border: '1px solid var(--glass-border)',
                borderRadius: 12, padding: '16px 18px', backdropFilter: 'blur(8px)'
              }}>
                <div style={{ fontSize: 11, color: 'var(--white-soft)', opacity: 0.6, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  📝 Notes & description du problème
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--white-soft)' }}>
                  {selected.notes}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <a href={`tel:${selected.tel}`} style={{
                flex: 1, padding: 12, textAlign: 'center',
                background: 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
                borderRadius: 10, color: 'white', textDecoration: 'none',
                fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
              }}>
                📞 Appeler
              </a>
              {selected.email && (
                <a href={`mailto:${selected.email}`} style={{
                  flex: 1, padding: 12, textAlign: 'center',
                  background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  borderRadius: 10, color: 'var(--white)', textDecoration: 'none',
                  fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                }}>
                  ✉️ Envoyer un email
                </a>
              )}
            </div>
          </div>
        ) : (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            height: '100%', opacity: 0.4, userSelect: 'none'
          }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>📋</div>
            <div style={{ fontSize: 16, color: 'var(--white-soft)' }}>Sélectionnez un rendez-vous</div>
          </div>
        )}
      </div>
    </div>
  )
}
