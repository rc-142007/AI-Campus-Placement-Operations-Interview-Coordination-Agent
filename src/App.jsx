import React, { useState } from 'react'
import './App.css'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-neutral-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <Header />
      
      {/* Main Content */}
      <main className="ml-64 mt-16 p-8">
        <Dashboard activeTab={activeTab} />
      </main>
    </div>
  )
}

export default App
