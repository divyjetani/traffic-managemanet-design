import './FrameworkActivities.css'

const activities = [
  { title: '1. Communication', desc: 'Understanding stakeholder needs and defining the system requirements.' },
  { title: '2. Planning', desc: 'Establishing project scope, resources, timeline, and risk management.' },
  { title: '3. Modeling', desc: 'Creating architectural designs, data models, AI prototypes, and UI wireframes.' },
  { title: '4. Construction', desc: 'Coding, testing, integrating IoT components, and training AI models.' },
  { title: '5. Deployment', desc: 'System integration testing, user training, production launch, and monitoring setup.' }
]

function FrameworkActivities() {
  return (
    <section className="page framework-activities">
      <h1>Framework Activities</h1>
      <p className="intro">The project follows the <strong>Generic Process Model</strong>, which consists of five framework activities.</p>
      <div className="activity-cards">
        {activities.map((act, idx) => (
          <div className="activity-card" key={idx}>
            <h3>{act.title}</h3>
            <p>{act.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FrameworkActivities
