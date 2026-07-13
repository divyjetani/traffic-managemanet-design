import './Team.css'

const roles = [
  'Software Engineers (frontend/backend)',
  'Database Administrators',
  'AI Specialists',
  'UI/UX Designers',
  'Cyber Security Experts',
  'IoT Engineers',
  'Project Manager'
]

function Team() {
  return (
    <section className="page team">
      <h1>Development Team</h1>
      <div className="team-cards">
        {roles.map((role, idx) => (
          <div className="team-card" key={idx}>
            👤 <span>{role}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Team
