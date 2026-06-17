import { useState } from 'react'

const defaultFactors = [
  { name: '月薪', weight: 5 },
  { name: '年终奖', weight: 4 },
  { name: '五险一金基数', weight: 4 },
  { name: '城市（生活成本）', weight: 4 },
  { name: '团队氛围（面试感受）', weight: 3 },
  { name: '技术栈匹配度', weight: 4 },
  { name: '成长空间', weight: 5 },
  { name: '工作时长（加班情况）', weight: 3 },
  { name: '通勤距离', weight: 2 },
  { name: '公司规模/稳定性', weight: 3 },
]

export default function OfferCompare() {
  const [offers, setOffers] = useState([
    { name: 'Offer A', scores: {} },
    { name: 'Offer B', scores: {} },
  ])
  const [weights, setWeights] = useState(
    Object.fromEntries(defaultFactors.map(f => [f.name, f.weight]))
  )
  const [showResult, setShowResult] = useState(false)

  const handleScore = (offerIdx, factor, value) => {
    const updated = [...offers]
    updated[offerIdx].scores[factor] = Number(value) || 0
    setOffers(updated)
  }

  const handleWeight = (factor, value) => {
    setWeights(prev => ({ ...prev, [factor]: Number(value) }))
  }

  const handleOfferName = (idx, name) => {
    const updated = [...offers]
    updated[idx].name = name
    setOffers(updated)
  }

  const addOffer = () => {
    if (offers.length >= 5) return
    setOffers([...offers, { name: `Offer ${offers.length + 1}`, scores: {} }])
  }

  const removeOffer = (idx) => {
    if (offers.length <= 2) return
    setOffers(offers.filter((_, i) => i !== idx))
  }

  const calcTotal = (offer) => {
    let total = 0
    let totalWeight = 0
    defaultFactors.forEach(f => {
      const score = offer.scores[f.name] || 0
      const weight = weights[f.name] || 0
      total += score * weight
      totalWeight += weight
    })
    return totalWeight > 0 ? (total / totalWeight).toFixed(1) : 0
  }

  return (
    <div className="page offer-page">
      <header className="page-header">
        <h1>Offer 对比工具</h1>
        <p>不同 Offer 各有优劣。把你在意的因素列出来，打个分，帮你理清思路。<br/>本工具不替你做决定，只帮你把"感觉"变成"数据"。</p>
      </header>

      {/* 权重设置 */}
      <section className="weight-section">
        <h3>第一步：给每个因素定个重要性（0-5 分）</h3>
        <div className="weight-grid">
          {defaultFactors.map(f => (
            <div key={f.name} className="weight-row">
              <label>{f.name}</label>
              <input
                type="range"
                min="0"
                max="5"
                value={weights[f.name]}
                onChange={e => handleWeight(f.name, e.target.value)}
              />
              <span className="weight-val">{weights[f.name]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Offer 打分 */}
      <section className="score-section">
        <h3>第二步：给每个 Offer 打分（1-10 分）</h3>
        <div className="offer-columns">
          {offers.map((offer, idx) => (
            <div key={idx} className="offer-col">
              <div className="offer-col-header">
                <input
                  className="offer-name-input"
                  value={offer.name}
                  onChange={e => handleOfferName(idx, e.target.value)}
                />
                {offers.length > 2 && (
                  <button className="remove-btn" onClick={() => removeOffer(idx)}>✕</button>
                )}
              </div>
              {defaultFactors.map(f => (
                <div key={f.name} className="score-row">
                  <label>{f.name}</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={offer.scores[f.name] || ''}
                    onChange={e => handleScore(idx, f.name, e.target.value)}
                    placeholder="0-10"
                  />
                </div>
              ))}
            </div>
          ))}
          {offers.length < 5 && (
            <button className="add-offer-btn" onClick={addOffer}>+ 添加 Offer</button>
          )}
        </div>
      </section>

      {/* 计算 */}
      <div className="calc-action">
        <button className="cta-btn" onClick={() => setShowResult(true)}>
          开始对比 →
        </button>
      </div>

      {showResult && (
        <section className="result-section">
          <h3>对比结果</h3>
          <div className="result-bars">
            {offers.map((offer, idx) => {
              const score = Number(calcTotal(offer))
              return (
                <div key={idx} className="result-bar-row">
                  <span className="result-name">{offer.name}</span>
                  <div className="result-bar-track">
                    <div
                      className="result-bar-fill"
                      style={{ width: `${(score / 10) * 100}%` }}
                    />
                  </div>
                  <span className="result-score">{score} / 10</span>
                </div>
              )
            })}
          </div>
          <p className="disclaimer">
            ⚠️ 这只是帮你梳理思路的工具，不是决策依据。最终选择请结合自己的真实感受。
          </p>
        </section>
      )}
    </div>
  )
}
