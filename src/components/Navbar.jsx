import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <button className="hamburger" onClick={toggleSidebar} aria-label="Toggle menu">
        ☰
      </button>
      <div className="navbar-brand">
        <NavLink to="/" className="brand-text">SCTMS Case Study</NavLink>
      </div>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/scenario">Scenario</NavLink></li>
        <li><NavLink to="/framework-activities">Activities</NavLink></li>
        <li><NavLink to="/task-sets">Task Sets</NavLink></li>
        <li><NavLink to="/work-products">Work Products</NavLink></li>
        <li><NavLink to="/risks">Risks</NavLink></li>
        <li><NavLink to="/stakeholders">Stakeholders</NavLink></li>
        <li><NavLink to="/requirements">Requirements</NavLink></li>
        <li><NavLink to="/timeline">Timeline</NavLink></li>
        <li><NavLink to="/team">Team</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navbar
