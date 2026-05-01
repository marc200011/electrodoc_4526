import React, { useState } from 'react'
import ChatPage from './pages/ChatPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'
import Header from './components/Header.jsx'

export default function App() {
  const [page, setPage] = useState('chat')

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header page={page} setPage={setPage} />
      {page === 'chat' ? <ChatPage /> : <HistoryPage />}
    </div>
  )
}
