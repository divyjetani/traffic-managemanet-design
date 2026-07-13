import './Stakeholders.css'

const stakeholders = [
  { icon: '🏛️', name: 'Municipal Corporation authorities' },
  { icon: '🚔', name: 'Traffic police department' },
  { icon: '👥', name: 'Commuters & general public' },
  { icon: '🚑', name: 'Emergency services (ambulance, fire, police)' },
  { icon: '📡', name: 'IoT / sensor / drone vendors' },
  { icon: '💻', name: 'Software development team (engineers, AI specialists, DBAs, security)' },
  { icon: '🖥️', name: 'City administrators & data analysts' },
  { icon: '🌦️', name: 'Weather department (external integration)' }
]

function Stakeholders() {
  return (
    <section className="page stakeholders">
      <h1>Stakeholders</h1>
      <ul className="stakeholder-list">
        {stakeholders.map((s, idx) => (
          <li key={idx}><span className="stakeholder-icon">{s.icon}</span> {s.name}</li>
        ))}
      </ul>
    </section>
  )
}

export default Stakeholders
