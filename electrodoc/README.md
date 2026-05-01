# ⚡ ElectroDoc — Diagnostic Électrique IA

Application web de diagnostic électrique alimentée par Claude (claude-sonnet-4-20250514).

## Fonctionnalités

- 💬 **Chatbot IA expert** — Diagnostique les problèmes électriques en français
- 🚨 **Évaluation de gravité** — Danger immédiat / Urgent / Peut attendre
- 🔒 **Conseils de sécurité** — Adaptés à chaque situation
- 📅 **Formulaire de RDV** — Prise de rendez-vous intégrée
- 📋 **Gestion des RDV** — Interface de suivi des demandes
- ⚡ **Réponses rapides** — Chips pour les problèmes courants

## Architecture

```
electrodoc/
├── frontend/          # React 18 + Vite
│   └── src/
│       ├── components/    # Header, MessageBubble, RDVForm
│       ├── pages/         # ChatPage, HistoryPage
│       └── services/      # chatService.js (API calls)
├── backend/           # Node.js + Express
│   └── src/
│       └── server.js      # API REST + Anthropic SDK
└── docker-compose.yml # Déploiement Docker
```

## Démarrage rapide

### Option 1 — Frontend seul (sans backend)

Le frontend peut appeler l'API Anthropic directement depuis le navigateur (mode développement).

```bash
cd frontend
npm install
npm run dev
```

Ouvrir http://localhost:5173

### Option 2 — Full stack (recommandé en production)

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env
# Éditer .env et renseigner ANTHROPIC_API_KEY
npm run dev
```

**2. Frontend**
```bash
cd frontend
npm install
npm run dev
```

### Option 3 — Docker

```bash
# À la racine du projet
cp backend/.env.example .env
# Renseigner ANTHROPIC_API_KEY dans .env
docker-compose up
```

## Variables d'environnement

| Variable | Description | Requis |
|----------|-------------|--------|
| `ANTHROPIC_API_KEY` | Clé API Anthropic (sk-ant-...) | ✅ |
| `PORT` | Port du backend (défaut: 3001) | Non |
| `FRONTEND_URL` | URL CORS autorisée | Non |

## Obtenir une clé API Anthropic

1. Créer un compte sur https://console.anthropic.com
2. Générer une clé API dans Settings > API Keys
3. Copier la clé dans le fichier `.env`

## Endpoints API

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/chat` | Envoyer un message au chatbot |
| POST | `/api/rdv` | Créer un rendez-vous |
| GET | `/api/rdv` | Lister les rendez-vous |
| DELETE | `/api/rdv/:id` | Supprimer un rendez-vous |
| GET | `/api/health` | Vérifier l'état du serveur |

## Sécurité

- Rate limiting sur l'API chat (50 req / 15 min)
- Helmet.js pour les headers de sécurité
- CORS configuré pour le domaine autorisé
- Sanitisation des messages (20 max, 2000 chars)
- Jamais de clé API exposée côté client en production

## Production

Pour la production, utilisez les variables d'environnement Vite pour pointer vers votre backend :

```bash
# frontend/.env.production
VITE_API_URL=https://api.votre-domaine.com
```

---

**En cas d'urgence électrique réelle : appelez le 18 (Pompiers) ou le 15 (SAMU)**



<!-- Anthropic API Key 1b66e6216431159d12c1e5c3bd67e13764ad0b95 -->