import React, { useState } from 'react'

const inputStyle = {
  background: 'var(--glass)',
  border: '1px solid var(--glass-border)',
  borderRadius: 10,
  padding: '9px 12px',
  color: 'var(--white)',
  fontSize: 13.5,
  fontFamily: 'DM Sans, sans-serif',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.2s'
}

export default function RDVForm({ onConfirm, prefillNote = '' }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    prenom: '', nom: '', tel: '', email: '',
    adresse: '', date: '', creneau: '',
    notes: prefillNote
  })

  const today = new Date().toISOString().split('T')[0]

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit() {
    if (!form.prenom || !form.nom || !form.tel) {
      alert('Veuillez remplir au moins votre prénom, nom et téléphone.')
      return
    }
    // Save to localStorage for history page
    const rdvs = JSON.parse(localStorage.getItem('electrodoc_rdvs') || '[]')
    const newRdv = { ...form, id: Date.now(), createdAt: new Date().toISOString() }
    rdvs.push(newRdv)
    localStorage.setItem('electrodoc_rdvs', JSON.stringify(rdvs))
    setSubmitted(true)
    if (onConfirm) onConfirm(form.prenom)
  }

  if (submitted) {
    return (
      <div style={{
        textAlign: 'center', padding: '20px',
        color: 'var(--green)', fontWeight: 600, fontSize: 15
      }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
        Rendez-vous confirmé !
        <div style={{
          fontSize: 13, color: 'var(--white-soft)',
          fontWeight: 400, marginTop: 8, opacity: 0.8
        }}>
          Merci {form.prenom}, un électricien vous contactera sous 2h.
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: 'rgba(13,34,68,0.8)',
      border: '1px solid rgba(45,114,232,0.3)',
      borderRadius: 16, padding: 20, marginTop: 10,
      backdropFilter: 'blur(12px)'
    }}>
      <h3 style={{
        fontFamily: 'Syne, sans-serif', fontSize: 16,
        color: 'var(--cyan)', marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 8
      }}>
        📅 Prendre un rendez-vous
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
        <Field label="Prénom" name="prenom" value={form.prenom} onChange={handleChange} placeholder="Jean" />
        <Field label="Nom" name="nom" value={form.nom} onChange={handleChange} placeholder="Dupont" />
        <Field label="Téléphone" name="tel" value={form.tel} onChange={handleChange} placeholder="06 12 34 56 78" type="tel" />
        <Field label="Email" name="email" value={form.email} onChange={handleChange} placeholder="jean@email.com" type="email" />
        <div style={{ gridColumn: '1 / -1' }}>
          <Field label="Adresse" name="adresse" value={form.adresse} onChange={handleChange} placeholder="15 rue de la Paix, Paris 75001" />
        </div>
        <Field label="Date souhaitée" name="date" value={form.date} onChange={handleChange} type="date" min={today} />
        <div>
          <label style={{ fontSize: 11, color: 'var(--white-soft)', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 5 }}>
            Créneau
          </label>
          <select name="creneau" value={form.creneau} onChange={handleChange} style={{ ...inputStyle }}>
            <option value="">Choisir…</option>
            <option>Matin (8h–12h)</option>
            <option>Après-midi (13h–17h)</option>
            <option>Soir (17h–20h)</option>
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ fontSize: 11, color: 'var(--white-soft)', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 5 }}>
            Notes complémentaires
          </label>
          <textarea
            name="notes" value={form.notes} onChange={handleChange}
            placeholder="Précisez le problème, l'accès au logement, etc."
            style={{ ...inputStyle, resize: 'none', height: 70 }}
          />
        </div>
      </div>

      <button onClick={handleSubmit} style={{
        width: '100%', padding: 11,
        background: 'linear-gradient(135deg, var(--blue-bright), var(--cyan))',
        border: 'none', borderRadius: 10, color: 'white',
        fontSize: 14, fontWeight: 600,
        fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
        marginTop: 4, transition: 'all 0.2s',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
      }}
        onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 6px 20px rgba(0,200,255,0.35)' }}
        onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none' }}
      >
        ⚡ Confirmer le rendez-vous
      </button>
    </div>
  )
}

function Field({ label, name, value, onChange, placeholder, type = 'text', min }) {
  return (
    <div>
      <label style={{
        fontSize: 11, color: 'var(--white-soft)', opacity: 0.7,
        textTransform: 'uppercase', letterSpacing: '0.5px',
        display: 'block', marginBottom: 5, fontWeight: 500
      }}>{label}</label>
      <input
        type={type} name={name} value={value} onChange={onChange}
        placeholder={placeholder} min={min}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = 'var(--blue-bright)'}
        onBlur={e => e.target.style.borderColor = 'var(--glass-border)'}
      />
    </div>
  )
}
