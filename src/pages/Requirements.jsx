import { useState } from 'react'
import './Requirements.css'

const functional = [
  'Real‑time traffic data ingestion from cameras, IoT, GPS, drones.',
  'AI‑based congestion and accident detection.',
  'Dynamic traffic signal timing adjustment.',
  'Alternate route recommendation via mobile app.',
  'Emergency vehicle priority override at signals.',
  'Traffic analysis report generation for administrators.',
  'Weather service integration (rain, fog handling).',
  'Emergency alert system (citizens & hospitals).',
  'Historical data storage for prediction and planning.',
  'Secure user authentication and role‑based access.'
]

const nonFunctional = [
  'High availability (24×7 operation with 99.9% uptime)',
  'Data security (end‑to‑end encryption, GDPR/DPDP compliance)',
  'Scalability to handle 10× normal peak load',
  'Low latency (<2 seconds for signal change)',
  'Mobile app usability (intuitive UI)',
  'Privacy‑by‑design for citizen data',
  'Interoperability with existing city IT systems',
  'Maintainability and modular architecture'
]

function Requirements() {
  const [activeTab, setActiveTab] = useState('functional')

  return (
    <section className="page requirements">
      <h1>System Requirements</h1>
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'functional' ? 'active' : ''}`}
          onClick={() => setActiveTab('functional')}
        >
          Functional Requirements
        </button>
        <button
          className={`tab ${activeTab === 'nonfunctional' ? 'active' : ''}`}
          onClick={() => setActiveTab('nonfunctional')}
        >
          Non‑Functional Requirements
        </button>
      </div>
      <div className="tab-content">
        {activeTab === 'functional' && (
          <ol className="req-list">
            {functional.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ol>
        )}
        {activeTab === 'nonfunctional' && (
          <ul className="req-list">
            {nonFunctional.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default Requirements
