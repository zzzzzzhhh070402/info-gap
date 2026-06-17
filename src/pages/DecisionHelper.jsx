import { useState } from 'react'

const topicA = {
  title: '考研还是工作？',
  intro: '这个问题没有标准答案。关键是：你自己在意什么？下面这些问题帮你把想法理清楚。',
  questions: [
    { id: 1, text: '你想做的方向，招聘时对学历的要求高吗？', hint: '算法岗普遍要硕士，前端/客户端相对宽松' },
    { id: 2, text: '你目前有能拿得出手的项目或实习经历吗？', hint: '如果为零，考研期间可以有 2-3 年缓冲期积累' },
    { id: 3, text: '家庭经济条件允许你多读 2-3 年书吗？', hint: '读研的机会成本 = 2-3 年工资 + 学费' },
    { id: 4, text: '你是真心想做研究，还是只是怕找不到工作？', hint: '如果只是怕找工作，主动准备求职可能比考研更直接' },
    { id: 5, text: '你目标学校的硕士，对你的目标企业有加分吗？', hint: '名校硕士简历关确实更好过，但普通学校的硕士加分有限' },
    { id: 6, text: '你现在的 GPA / 竞赛 / 论文能保研吗？如果只能考，你扛得住一年高强度备考吗？', hint: '考研的失败成本很高，慎重评估自己的抗压能力' },
  ],
}

const topicB = {
  title: '选哪个 Offer？',
  intro: '钱不是唯一因素。五年后的你，会感谢今天考虑了这些问题的自己。',
  questions: [
    { id: 1, text: '哪个公司的技术栈更主流、未来跳槽更值钱？', hint: '考虑 3-5 年后的市场价值，不只比现在的月薪' },
    { id: 2, text: '面试的时候，你觉得哪个团队的 Leader 更靠谱？', hint: '一个好 Leader 比多 2K 月薪重要得多' },
    { id: 3, text: '两个城市的生活成本差多少？到手的钱能剩多少？', hint: '一线城市挣 15K 可能不如二线 10K 存得多' },
    { id: 4, text: '哪个公司能让你接触到更核心的业务？', hint: '打杂三年不如核心业务做一年' },
    { id: 5, text: '如果一年后想跳槽，哪个经历在简历上更好看？', hint: '大厂镀金效应仍然存在，但创业公司的成长速度也可能更快' },
    { id: 6, text: '你自己的身体扛得住加班的强度吗？', hint: '不要拿健康换工资。长期 996 的身体代价比你想象的大' },
  ],
}

export default function DecisionHelper() {
  const [activeTopic, setActiveTopic] = useState(null)
  const [answers, setAnswers] = useState({})

  const currentTopic = activeTopic === 'a' ? topicA : activeTopic === 'b' ? topicB : null

  const handleAnswer = (topicKey, qId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [`${topicKey}-${qId}`]: answer,
    }))
  }

  const answeredCount = currentTopic
    ? currentTopic.questions.filter(q => answers[`${activeTopic}-${q.id}`]).length
    : 0

  return (
    <div className="page decision-page">
      <header className="page-header">
        <h1>决策辅助</h1>
        <p>不替你做决定，但帮你想清楚自己到底在意什么。<br/>每个选择背后都有代价，我们能做的是让代价变"已知"而不是"意外"。</p>
      </header>

      <div className="decision-topics">
        <button
          className={`topic-card ${activeTopic === 'a' ? 'active' : ''}`}
          onClick={() => setActiveTopic(activeTopic === 'a' ? null : 'a')}
        >
          <span className="topic-icon">🎓</span>
          <h3>{topicA.title}</h3>
          <p>适合大二、大三还在犹豫的同学</p>
        </button>
        <button
          className={`topic-card ${activeTopic === 'b' ? 'active' : ''}`}
          onClick={() => setActiveTopic(activeTopic === 'b' ? null : 'b')}
        >
          <span className="topic-icon">💼</span>
          <h3>{topicB.title}</h3>
          <p>适合手上有 Offer、不知道怎么选的同学</p>
        </button>
      </div>

      {currentTopic && (
        <section className="questions-section">
          <div className="questions-header">
            <h3>{currentTopic.title}</h3>
            <p>{currentTopic.intro}</p>
            <div className="progress">
              已思考：{answeredCount} / {currentTopic.questions.length}
            </div>
          </div>

          <div className="questions-list">
            {currentTopic.questions.map(q => (
              <div key={q.id} className="question-card">
                <p className="q-text">{q.text}</p>
                <p className="q-hint">💡 {q.hint}</p>
                <textarea
                  placeholder="写下你的想法…（别人看不到，只给你自己看）"
                  rows={3}
                  value={answers[`${activeTopic}-${q.id}`] || ''}
                  onChange={e => handleAnswer(activeTopic, q.id, e.target.value)}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {!currentTopic && (
        <div className="empty-hint">
          <p>👆 选一个你正在纠结的问题</p>
        </div>
      )}

      {/* 导师评价说明 */}
      <section className="advisor-note">
        <h3>关于导师评价</h3>
        <p>我们非常清楚，导师信息是高校里最大的信息黑洞之一。但公开的导师评价涉及法律和隐私风险，目前这个版本暂不包含此功能。后续如果有合规的解决方案，会第一时间上线。</p>
        <p>在此之前，建议通过以下方式了解导师：</p>
        <ul>
          <li>直接找目标导师实验室的学长学姐私聊（最靠谱）</li>
          <li>看导师的论文发表频率和一作情况（判断其学术活跃度）</li>
          <li>观察导师实验室的毕业生去向（判断其实力与人脉）</li>
        </ul>
      </section>
    </div>
  )
}
