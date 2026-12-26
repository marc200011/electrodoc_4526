# ElectroDoc - AI Electrical Troubleshooting Assistant

Web application that helps a user describe an electrical problem in plain French and get an immediate, structured first assessment before calling a professional. The assistant is powered by Claude through the Anthropic API.

> For a real electrical emergency, call 18 (fire brigade) or 15 (medical emergency) in France. The app gives guidance and does not replace a licensed electrician.

## Features

- Expert AI chatbot that diagnoses electrical problems in French
- Severity assessment: immediate danger / urgent / can wait
- Safety advice adapted to each situation
- Appointment request form with a follow-up interface for requests
- Quick-reply chips for common problems

## Architecture

The application source is in the [electrodoc](electrodoc) folder.

~~~
electrodoc/
  frontend/            React 18 + Vite
    src/components/    Header, MessageBubble, RDVForm
    src/pages/         ChatPage, HistoryPage
    src/services/      chatService.js (API calls)
  backend/             Node.js + Express
    src/server.js      REST API + Anthropic SDK
  docker-compose.yml   Docker deployment
~~~

## API endpoints

| Method | Route | Description |
| --- | --- | --- |
| POST | /api/chat | Send a message to the chatbot |
| POST | /api/rdv | Create an appointment request |
| GET | /api/rdv | List appointment requests |
| DELETE | /api/rdv/:id | Delete an appointment request |
| GET | /api/health | Check server health |

## Getting started

### Frontend only (development)
~~~
cd electrodoc/frontend
npm install
npm run dev
~~~
Open http://localhost:5173

### Full stack
1. Backend: go to electrodoc/backend, run npm install, copy .env.example to .env and set ANTHROPIC_API_KEY, then npm run dev.
2. Frontend: go to electrodoc/frontend, run npm install, then npm run dev.

### Docker
From the electrodoc folder, copy backend/.env.example to .env, set ANTHROPIC_API_KEY, then run docker-compose up.

## Configuration

| Variable | Description | Required |
| --- | --- | --- |
| ANTHROPIC_API_KEY | Anthropic API key | Yes |
| PORT | Backend port (default 3001) | No |
| FRONTEND_URL | Allowed CORS origin | No |

Never commit your API key. Keep it in the untracked .env file on the server.

## Security

- Rate limiting on the chat API (50 requests per 15 minutes)
- Helmet.js security headers
- CORS restricted to the allowed origin
- Message sanitisation: 20 messages maximum, 2000 characters each
- API key kept server-side, never exposed in the client in production
- Local frontend development reads the key from VITE_ANTHROPIC_API_KEY in an untracked .env file; never commit real keys
