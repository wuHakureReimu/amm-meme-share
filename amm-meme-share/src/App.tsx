import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import MemeSquare from './components/MemeSquare'
import DisclaimerModal from './components/DisclaimerModal'
import { useMemes } from './hooks/useMemes'

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'square'>('dashboard')
  const [disclaimerOpen, setDisclaimerOpen] = useState(false)
  const { loading } = useMemes()

  return (
    <>
      <Header 
        onNavigate={setCurrentView} 
        currentView={currentView}
        onOpenDisclaimer={() => setDisclaimerOpen(true)}
      />
      
      <main className={`view-container ${currentView}`}>
        <div key={currentView} className="view-transition">
          {loading ? (
            <div className="loading-skeleton">加载喵星人中...</div>
          ) : currentView === 'dashboard' ? (
            <Dashboard />
          ) : (
            <MemeSquare />
          )}
        </div>
      </main>

      <Footer onOpenDisclaimer={() => setDisclaimerOpen(true)} />
      <DisclaimerModal isOpen={disclaimerOpen} onClose={() => setDisclaimerOpen(false)} />
    </>
  )
}

export default App