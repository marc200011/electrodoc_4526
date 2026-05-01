const SYSTEM_PROMPT = `Tu es ElectroDoc, un expert en diagnostics électriques résidentiels. Tu aides les propriétaires à diagnostiquer leurs problèmes électriques en français.

Ton processus :
1. Pose des questions précises pour cerner le problème.
2. Évalue la gravité avec [DANGER-IMMEDIAT], [URGENT] ou [PEUT-ATTENDRE].
3. Donne des conseils de sécurité adaptés.
4. Explique pourquoi un électricien est nécessaire.
5. Si intervention pro recommandée, termine par AFFICHER_FORMULAIRE_RDV.

Règles : Ne jamais conseiller de toucher des fils. Toujours mentionner le disjoncteur général. Max 200 mots. Français uniquement.`

export async function sendChat(messages) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': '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',
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages
    })
  })

  const data = await response.json()
  if (data.error) throw new Error(data.error.message)
  return data.content?.[0]?.text || "Désolé, une erreur s'est produite."
}

export const QUICK_REPLIES = [
  "💡 Lumières qui clignotent",
  "⚡ Disjoncteur qui saute",
  "🔌 Prise qui ne fonctionne pas",
  "🔥 Odeur de brûlé",
  "💀 Légère électrocution",
  "🌑 Panne générale",
  "🔆 Problème d'éclairage",
  "🌡️ Tableau électrique chaud"
]