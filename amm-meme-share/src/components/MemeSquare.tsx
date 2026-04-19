// src/components/MemeSquare.tsx
import { useState, useEffect } from 'react'
import FilterBar from './FilterBar'
import MemeGrid from './MemeGrid'
import { useMemes } from '../hooks/useMemes'
import { filterMemes } from '../utils/memeHelpers'

const MemeSquare = () => {
  const { memes, characters, tags } = useMemes()
  const [selectedCharacter, setSelectedCharacter] = useState('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [randomMode, setRandomMode] = useState(false)
  const pageSize = 15

  const filtered = filterMemes(memes, selectedCharacter, selectedTags)
  
  const displayedMemes = randomMode 
    ? [...filtered].sort(() => Math.random() - 0.5).slice(0, pageSize)
    : filtered.slice((currentPage-1)*pageSize, currentPage*pageSize)

  const totalPages = Math.ceil(filtered.length / pageSize)

  useEffect(() => {
    setCurrentPage(1)
    setRandomMode(false)
  }, [selectedCharacter, selectedTags])

  return (
    <div className="meme-square">
      <div className="square-toolbar">
        <FilterBar
          characters={characters}
          allTags={tags}
          selectedCharacter={selectedCharacter}
          onCharacterChange={setSelectedCharacter}
          selectedTags={selectedTags}
          onTagsChange={setSelectedTags}
          randomMode={randomMode}
          onRandomToggle={() => setRandomMode(!randomMode)}
          currentPageMemes={displayedMemes}
        />
      </div>
      
      <MemeGrid memes={displayedMemes} />
      
      {!randomMode && totalPages > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p-1)}>←</button>
          <span>{currentPage} / {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p+1)}>→</button>
        </div>
      )}
    </div>
  )
}

export default MemeSquare