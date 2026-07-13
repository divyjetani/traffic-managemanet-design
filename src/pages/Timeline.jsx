import './Timeline.css'

const phases = [
  { months: 'Months 1‑2', label: 'Communication & Requirements' },
  { months: 'Months 3‑4', label: 'Planning & Architecture' },
  { months: 'Months 5‑7', label: 'Modeling & Prototyping' },
  { months: 'Months 8‑10', label: 'Construction & Integration' },
  { months: 'Months 11‑12', label: 'Deployment & Training' }
]

function Timeline() {
  return (
    <section className="page timeline">
      <h1>Project Timeline (12 Months)</h1>
      <div className="timeline-horizontal">
        {phases.map((phase, idx) => (
          <div className="timeline-phase" key={idx}>
            <div className="phase-marker"></div>
            <div className="phase-content">
              <strong>{phase.months}</strong>
              <p>{phase.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Timeline
