import './Risks.css'

const riskList = [
  {
    title: 'Real‑time data stream latency / unavailability',
    impact: 'Delayed signal adjustment, missed accident detection.',
    mitigation: 'Implement message queues (e.g., Kafka), fallback local processing on edge devices, deploy redundant sensors.'
  },
  {
    title: 'AI model accuracy in adverse weather / low light',
    impact: 'False negatives in accident detection, causing safety issues.',
    mitigation: 'Train with diverse datasets (rain, fog, night), continuous online learning, human‑in‑the‑loop validation for critical alerts.'
  },
  {
    title: 'Budget overrun due to scope creep',
    impact: 'Project delays, compromised quality.',
    mitigation: 'Strict change control board, phased delivery (MVP first), weekly budget tracking and reporting.'
  }
]

function Risks() {
  return (
    <section className="page risks">
      <h1>Project Risks & Mitigation Strategies</h1>
      <div className="risk-cards">
        {riskList.map((risk, idx) => (
          <div className="risk-card" key={idx}>
            <h3 className="risk-title">⚠️ {risk.title}</h3>
            <p><strong>Impact:</strong> {risk.impact}</p>
            <p><strong>Mitigation:</strong> {risk.mitigation}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Risks
