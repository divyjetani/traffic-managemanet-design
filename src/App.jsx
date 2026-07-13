import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Scenario from './pages/Scenario'
import FrameworkActivities from './pages/FrameworkActivities'
import TaskSets from './pages/TaskSets'
import WorkProducts from './pages/WorkProducts'
import Risks from './pages/Risks'
import Stakeholders from './pages/Stakeholders'
import Requirements from './pages/Requirements'
import Timeline from './pages/Timeline'
import Team from './pages/Team'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/scenario" element={<Scenario />} />
        <Route path="/framework-activities" element={<FrameworkActivities />} />
        <Route path="/task-sets" element={<TaskSets />} />
        <Route path="/work-products" element={<WorkProducts />} />
        <Route path="/risks" element={<Risks />} />
        <Route path="/stakeholders" element={<Stakeholders />} />
        <Route path="/requirements" element={<Requirements />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
