import { useState, useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import jdSkills from '../data/skills.js'

const directions = Object.entries(jdSkills).map(([key, val]) => ({ key, ...val }))

export default function SkillGap() {
  const [selected, setSelected] = useState(null)
  const [selfScores, setSelfScores] = useState({})
  const chartRef = useRef(null)

  const current = selected ? jdSkills[selected] : null

  useEffect(() => {
    if (!current || !chartRef.current) return
    const chart = echarts.init(chartRef.current)

    const names = current.skills.map(s => s.name)
    const jdValues = current.skills.map(s => s.weight)
    const selfValues = current.skills.map(s => selfScores[s.name] || 0)

    chart.setOption({
      radar: {
        indicator: names.map(name => ({ name, max: 10 })),
        center: ['50%', '55%'],
        radius: '65%',
      },
      series: [
        {
          type: 'radar',
          data: [
            { value: jdValues, name: '企业要求', lineStyle: { color: '#e74c3c', width: 2 }, areaStyle: { color: 'rgba(231,76,60,0.08)' }, itemStyle: { color: '#e74c3c' } },
            { value: selfValues, name: '你的能力', lineStyle: { color: '#3498db', width: 2 }, areaStyle: { color: 'rgba(52,152,219,0.15)' }, itemStyle: { color: '#3498db' } },
          ],
        },
      ],
    })

    return () => chart.dispose()
  }, [current, selfScores])

  const handleSelect = (key) => {
    setSelected(key)
    const skills = jdSkills[key].skills
    const initial = {}
    skills.forEach(s => { initial[s.name] = 0 })
    setSelfScores(initial)
  }

  const handleScoreChange = (name, value) => {
    setSelfScores(prev => ({ ...prev, [name]: Number(value) }))
  }

  return (
    <div className="page skill-gap-page">
      <header className="page-header">
        <h1>岗位能力差距分析</h1>
        <p>选一个方向，勾你会的技能，看看你和企业要求之间差多远。</p>
      </header>

      <div className="direction-grid">
        {directions.map(d => (
          <button
            key={d.key}
            className={`direction-card ${selected === d.key ? 'selected' : ''}`}
            onClick={() => handleSelect(d.key)}
          >
            <span className="dir-name">{d.title}</span>
          </button>
        ))}
      </div>

      {current && (
        <section className="skill-section">
          <div className="skill-layout">
            <div className="skill-form">
              <h3>给你的能力打分（0 = 完全不会，10 = 专家水平）</h3>
              <p className="hint">诚实对待自己，差距图才有参考价值</p>
              {current.skills.map(skill => (
                <div key={skill.name} className="slider-row">
                  <label>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-score">{selfScores[skill.name] || 0}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={selfScores[skill.name] || 0}
                    onChange={e => handleScoreChange(skill.name, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div className="skill-chart">
              <div ref={chartRef} style={{ width: '100%', height: 420 }} />
              {current.salary && (
                <div className="salary-info">
                  <span className="salary-label">{current.salary.unit}</span>
                  <div className="salary-bar">
                    <span className="salary-seg low">低：{current.salary.low}</span>
                    <span className="salary-seg mid">中位：{current.salary.mid}</span>
                    <span className="salary-seg high">高：{current.salary.high}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {!selected && (
        <div className="empty-hint">
          <p>👆 先选一个你想了解的方向</p>
        </div>
      )}
    </div>
  )
}
