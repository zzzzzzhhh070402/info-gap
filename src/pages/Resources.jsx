import { useState } from 'react'
import resources from '../data/resources.js'

const directions = Object.entries(resources).map(([key, val]) => ({ key, ...val }))

export default function Resources() {
  const [selectedDir, setSelectedDir] = useState(null)
  const [activeTab, setActiveTab] = useState('courses')

  const current = selectedDir ? resources[selectedDir] : null

  return (
    <div className="page resources-page">
      <header className="page-header">
        <h1>资源去噪</h1>
        <p>
          每个方向只精选几门课和几本书。不多，但都是经得起考验的。
          <br />
          先选方向，再看推荐。
        </p>
      </header>

      {/* 方向选择 */}
      <div className="direction-grid">
        {directions.map(d => (
          <button
            key={d.key}
            className={`direction-card ${selectedDir === d.key ? 'selected' : ''}`}
            onClick={() => { setSelectedDir(selectedDir === d.key ? null : d.key); setActiveTab('courses') }}
          >
            <span className="dir-icon">{d.icon}</span>
            <span className="dir-name">{d.name}</span>
          </button>
        ))}
      </div>

      {current && (
        <div className="resource-content">
          <div className="direction-intro">
            <p>{current.intro}</p>
          </div>

          {/* Tab 切换 */}
          <div className="tab-row">
            <button
              className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              推荐课程 ({current.courses.length})
            </button>
            <button
              className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
              onClick={() => setActiveTab('books')}
            >
              推荐书籍 ({current.books.length})
            </button>
          </div>

          {/* 课程 */}
          {activeTab === 'courses' && (
            <div className="resource-grid">
              {current.courses.map((item, i) => (
                <div key={i} className="resource-card">
                  <div className="res-header">
                    <h3>{item.title}</h3>
                    {item.platform && <span className="res-platform">{item.platform}</span>}
                  </div>
                  <p className="res-why">{item.why}</p>
                  <div className="res-tags">
                    {item.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="res-link">
                      前往学习 →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 书籍 */}
          {activeTab === 'books' && (
            <div className="resource-grid">
              {current.books.map((item, i) => (
                <div key={i} className="resource-card">
                  <div className="res-header">
                    <h3>{item.title}</h3>
                  </div>
                  <p className="res-why">{item.why}</p>
                  <div className="res-tags">
                    {item.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!selectedDir && (
        <div className="empty-hint">
          <p>👆 先选一个你感兴趣的方向，看看我们为你精选了什么</p>
        </div>
      )}
    </div>
  )
}
