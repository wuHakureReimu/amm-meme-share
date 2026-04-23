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
  const [navigateToCharacter, setNavigateToCharacter] = useState<string | null>(null)
  const { loading } = useMemes()

  // 从 Dashboard 导航到指定角色专区
  const handleNavigateToCharacter = (character: string) => {
    setNavigateToCharacter(character)
    setCurrentView('square')
  }

  // 清除导航目标（MemeSquare 读取后会清除）
  const clearNavigateToCharacter = () => {
    setNavigateToCharacter(null)
  }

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
            <Dashboard onNavigateToCharacter={handleNavigateToCharacter} />
          ) : (
            <MemeSquare
              initialCharacter={navigateToCharacter}
              onInitialCharacterUsed={clearNavigateToCharacter}
            />
          )}
        </div>
      </main>

      <Footer onOpenDisclaimer={() => setDisclaimerOpen(true)} />
      <DisclaimerModal isOpen={disclaimerOpen} onClose={() => setDisclaimerOpen(false)} />
    </>
  )
}

export default App