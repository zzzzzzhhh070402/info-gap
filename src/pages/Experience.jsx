import { useState } from 'react'
import experiences from '../data/experiences.js'

const types = ['全部', '面经', '实习体验', '如果重来', '踩坑分享']
const directions = ['全部', '后端开发', '前端开发', '算法工程师', '移动端', '跨专业']

export default function Experience() {
  const [typeFilter, setTypeFilter] = useState('全部')
  const [dirFilter, setDirFilter] = useState('全部')
  const [expanded, setExpanded] = useState(null)

  const filtered = experiences.filter(e => {
    if (typeFilter !== '全部' && e.type !== typeFilter) return false
    if (dirFilter !== '全部' && e.direction !== dirFilter) return false
    return true
  })

  return (
    <div className="page experience-page">
      <header className="page-header">
        <h1>真实经验库</h1>
        <p>前辈走过的路、踩过的坑、做过的选择。这些信息，学校和课本不会告诉你。</p>
      </header>

      <div className="filter-row">
        <div className="filter-group">
          <label>类型：</label>
          {types.map(t => (
            <button
              key={t}
              className={`filter-btn ${typeFilter === t ? 'active' : ''}`}
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <label>方向：</label>
          {directions.map(d => (
            <button
              key={d}
              className={`filter-btn ${dirFilter === d ? 'active' : ''}`}
              onClick={() => setDirFilter(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="experience-list">
        {filtered.map(exp => (
          <article
            key={exp.id}
            className={`experience-card ${expanded === exp.id ? 'expanded' : ''}`}
            onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
          >
            <div className="exp-header">
              <span className="exp-type">{exp.type}</span>
              <span className="exp-dir">{exp.direction}</span>
              <h3>{exp.title}</h3>
              <div className="exp-meta">
                <span>{exp.author}</span>
                <span>·</span>
                <span>{exp.school}</span>
                <span>·</span>
                <span>{exp.date}</span>
              </div>
            </div>
            <p className="exp-excerpt">{exp.excerpt}</p>
            {expanded === exp.id && (
              <div className="exp-detail">
                <div className="if-start-over">
                  <h4>🔄 如果重来一次</h4>
                  <p>{exp.ifStartOver}</p>
                </div>
                <div className="exp-tags">
                  {exp.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
