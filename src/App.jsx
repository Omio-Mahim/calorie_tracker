import React, { useState } from 'react'
import { ToastsProvider } from './hooks/useToasts'
import { CaloriesProvider } from './hooks/useCalories'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import Settings from './pages/Settings'
import Toasts from './components/Toasts'
import './App.css'

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <ToastsProvider>
      <CaloriesProvider>
        <div className="app">
          <header className="appHeader">
            <h1>Calorie Tracker</h1>
            <nav>
              <button className={page === 'dashboard' ? 'active' : ''} onClick={() => setPage('dashboard')}>Dashboard</button>
              <button className={page === 'history' ? 'active' : ''} onClick={() => setPage('history')}>History</button>
              <button className={page === 'settings' ? 'active' : ''} onClick={() => setPage('settings')}>Settings</button>
            </nav>
          </header>

          <main className="appMain">
            <div className="mainCard card">
              {page === 'dashboard' && <Dashboard />}
              {page === 'history' && <History />}
              {page === 'settings' && <Settings />}
            </div>
          </main>

          <footer className="appFooter">© {new Date().getFullYear()} Calorie Tracker</footer>

          <Toasts />
        </div>
      </CaloriesProvider>
    </ToastsProvider>
  )
}
