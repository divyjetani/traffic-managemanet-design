import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar({ isOpen, onLinkClick }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <nav>
        <ul className="sidebar-nav">
          <li><NavLink to="/" end onClick={onLinkClick}>🏠 Home</NavLink></li>
          <li><NavLink to="/scenario" onClick={onLinkClick}>📋 Scenario</NavLink></li>
          <li><NavLink to="/framework-activities" onClick={onLinkClick}>⚙️ Activities</NavLink></li>
          <li><NavLink to="/task-sets" onClick={onLinkClick}>📌 Task Sets</NavLink></li>
          <li><NavLink to="/work-products" onClick={onLinkClick}>📦 Work Products</NavLink></li>
          <li><NavLink to="/risks" onClick={onLinkClick}>⚠️ Risks</NavLink></li>
          <li><NavLink to="/stakeholders" onClick={onLinkClick}>👥 Stakeholders</NavLink></li>
          <li><NavLink to="/requirements" onClick={onLinkClick}>📝 Requirements</NavLink></li>
          <li><NavLink to="/timeline" onClick={onLinkClick}>⏳ Timeline</NavLink></li>
          <li><NavLink to="/team" onClick={onLinkClick}>👨‍💻 Team</NavLink></li>
          <li><NavLink to="/contact" onClick={onLinkClick}>📬 Contact</NavLink></li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
