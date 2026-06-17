import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import LearningPath from './pages/LearningPath.jsx'
import Experience from './pages/Experience.jsx'
import Resources from './pages/Resources.jsx'
import SkillGap from './pages/SkillGap.jsx'
import OfferCompare from './pages/OfferCompare.jsx'
import DecisionHelper from './pages/DecisionHelper.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learning-path" element={<LearningPath />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/skill-gap" element={<SkillGap />} />
          <Route path="/offer-compare" element={<OfferCompare />} />
          <Route path="/decision" element={<DecisionHelper />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
