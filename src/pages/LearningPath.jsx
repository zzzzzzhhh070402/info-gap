import { useState } from 'react'
import paths from '../data/paths.js'

export default function LearningPath() {
  const [selected, setSelected] = useState(null)

  const current = paths.find(p => p.id === selected)

  return (
    <div className="page learning-path-page">
      <header className="page-header">
        <h1>对比式学习路径图</h1>
        <p>左边是你学校教的，右边是企业实际要的。中间那条沟，就是你的努力方向。</p>
      </header>

      <div className="direction-grid">
        {paths.map(p => (
          <button
            key={p.id}
            className={`direction-card ${selected === p.id ? 'selected' : ''}`}
            onClick={() => setSelected(selected === p.id ? null : p.id)}
          >
            <span className="dir-icon">{p.icon}</span>
            <span className="dir-name">{p.name}</span>
          </button>
        ))}
      </div>

      {current && (
        <section className="comparison-section">
          <div className="direction-intro">
            <p>{current.description}</p>
          </div>

          <div className="comparison-grid">
            <div className="comparison-col school-col">
              <h3>🏫 学校教的内容</h3>
              <ul>
                {current.school.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="comparison-gap">
              <div className="gap-arrow">→</div>
              <div className="gap-text">{current.gap}</div>
            </div>

            <div className="comparison-col company-col">
              <h3>🏢 企业实际要求</h3>
              <ul>
                {current.company.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="learn-order">
            <h3>📋 建议学习路线</h3>
            <ol>
              {current.learnOrder.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {!selected && (
        <div className="empty-hint">
          <p>👆 先选一个你感兴趣的方向，看看学校和企业之间到底差了什么</p>
        </div>
      )}
    </div>
  )
}
