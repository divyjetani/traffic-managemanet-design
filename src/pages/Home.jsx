import { NavLink } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h1>Smart City Traffic Management System (SCTMS)</h1>
        <p className="subtitle">A Case Study in Generic Process Model</p>
        <p className="intro">
          Metro City faces severe traffic congestion, frequent accidents, delayed emergency responses,
          and rising pollution. The Municipal Corporation has initiated a project to build a Smart City
          Traffic Management System that leverages IoT, AI, and real‑time data to transform urban mobility.
          This website presents the complete project plan using the Generic Process Model
          (Communication, Planning, Modeling, Construction, Deployment).
        </p>
        <div className="hero-buttons">
          <NavLink to="/scenario" className="btn primary">Explore the Case Study</NavLink>
          <NavLink to="/framework-activities" className="btn secondary">View Project Plan</NavLink>
        </div>
      </div>
    </section>
  )
}

export default Home
