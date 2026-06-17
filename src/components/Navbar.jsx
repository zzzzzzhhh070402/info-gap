import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/learning-path', label: '学习路径' },
  { path: '/experience', label: '经验库' },
  { path: '/skill-gap', label: '能力评测' },
  { path: '/resources', label: '资源推荐' },
  { path: '/offer-compare', label: 'Offer对比' },
  { path: '/decision', label: '决策助手' },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          📡 信息差地图
        </Link>
        <ul className="navbar-links">
          {navItems.map(item => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={pathname === item.path ? 'active' : ''}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
