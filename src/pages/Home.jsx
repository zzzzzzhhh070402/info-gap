import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const segments = [
  {
    level: 1,
    icon: '🎯',
    title: '我大概清楚',
    desc: '知道每个方向是干什么的，想看薪资、面经和具体 JD 要求',
    target: '/skill-gap',
    btnText: '直接看能力差距',
  },
  {
    level: 2,
    icon: '🔍',
    title: '我懂一点但很模糊',
    desc: '大概知道有几个方向，但不清楚具体有什么区别、我该往哪走',
    target: '/learning-path',
    btnText: '看看各方向到底做什么',
  },
  {
    level: 3,
    icon: '🌱',
    title: '我完全不懂',
    desc: '刚接触计算机专业，不知道这个行业有哪些岗位、需要学什么',
    target: '/learning-path',
    btnText: '从零开始了解',
  },
]

const features = [
  {
    icon: '📊',
    title: '能力差距分析',
    desc: 'JD 要求 v.s. 你的能力，雷达图一目了然',
    link: '/skill-gap',
  },
  {
    icon: '📝',
    title: '真实经验库',
    desc: '1000+ 面经、实习体验和踩坑教训',
    link: '/experience',
  },
  {
    icon: '📖',
    title: '学习路径图',
    desc: '学校教什么 v.s. 企业要什么，对比呈现',
    link: '/learning-path',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [answered, setAnswered] = useState(false)

  const handleChoice = (target) => {
    setAnswered(true)
    setTimeout(() => navigate(target), 400)
  }

  return (
    <div className="home">
      {/* 首屏 */}
      <section className="hero-section">
        <h1 className="hero-title">
          学校教了什么，企业要什么？
        </h1>
        <p className="hero-subtitle">
          帮你补齐计算机专业的信息差，少走两年弯路
        </p>

        {!answered && (
          <div className="segment-question">
            <p className="segment-label">你对自己想走的方向，了解多少？</p>
            <div className="segment-cards">
              {segments.map((seg) => (
                <button
                  key={seg.level}
                  className="segment-card"
                  onClick={() => handleChoice(seg.target)}
                >
                  <span className="seg-icon">{seg.icon}</span>
                  <h3>{seg.title}</h3>
                  <p>{seg.desc}</p>
                  <span className="seg-btn">{seg.btnText} →</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {answered && (
          <p className="nav-hint">正在跳转…</p>
        )}
      </section>

      {/* 功能卡片 */}
      <section className="features-section">
        <h2 className="section-title">你能在这里做什么</h2>
        <div className="features-grid">
          {features.map((f) => (
            <a key={f.title} href={f.link} className="feature-card">
              <span className="feat-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="feat-link">去看看 →</span>
            </a>
          ))}
        </div>
      </section>

      {/* 数据背书 */}
      <section className="trust-section">
        <div className="trust-items">
          <div className="trust-item">
            <strong>8</strong>
            <span>技术方向覆盖</span>
          </div>
          <div className="trust-item">
            <strong>1000+</strong>
            <span>真实经验投稿</span>
          </div>
          <div className="trust-item">
            <strong>50,000+</strong>
            <span>计算机学生看过</span>
          </div>
        </div>
      </section>

      {/* CTA 底部 */}
      <section className="cta-section">
        <h2>还在迷茫？从这里开始</h2>
        <button className="cta-btn" onClick={() => navigate('/skill-gap')}>
          免费测能力差距 →
        </button>
      </section>
    </div>
  )
}
