// src/components/Dashboard.tsx
import { useEffect, useState } from 'react'
import { useMemes } from '../hooks/useMemes'
import { Link } from 'react-feather'

const Dashboard = () => {
  const { memes, characters } = useMemes()
  const [randomMeme, setRandomMeme] = useState<any>(null)

  useEffect(() => {
    if (memes.length) {
      const randomIndex = Math.floor(Math.random() * memes.length)
      setRandomMeme(memes[randomIndex])
    }
  }, [memes])

  // 模拟访问量数据
  const visitData = [114, 514, 191, 98,10]

  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        {/* 每日随机推送 */}
        <div className="card random-card">
          <h3>✨ 随机meme</h3>
          {randomMeme && (
            <div className="random-meme-display">
              <img src={randomMeme.path} alt="random meme" />
              <div className="meme-tags">
                <span className="tag">{randomMeme.character}</span>
                {randomMeme.tags?.slice(0,2).map((t: string) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 专区快速入口 */}
        <div className="card zones-card">
          <h3>📁 表情包专区</h3>
          <div className="zone-links">
            <Link to="/square?character=all" className="zone-link all">✨ 全部</Link>
            {characters.map(char => (
              <Link key={char} to={`/square?character=${char}`} className="zone-link">
                {char === 'amiaomiao' ? '🐱 阿喵喵' : `🐾 ${char}`}
              </Link>
            ))}
          </div>
        </div>

        {/* 访问量看板 */}
        <div className="card stats-card">
          <h3>📊 近期访问量</h3>
          <div className="visit-chart">
            {visitData.map((val, i) => (
              <div key={i} className="chart-bar" style={{ height: `${val/6}px` }}>
                <span className="bar-value">{val}</span>
              </div>
            ))}
          </div>
          <div className="chart-labels">
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard