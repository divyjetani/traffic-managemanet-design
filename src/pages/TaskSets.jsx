import { useState } from 'react'
import './TaskSets.css'

const taskData = {
  Communication: [
    'Stakeholder identification',
    'Requirement elicitation',
    'Requirement negotiation',
    'Requirement specification',
    'Requirement validation',
    'Feasibility study'
  ],
  Planning: [
    'Define project scope',
    'Estimate effort & cost',
    'Create schedule (Gantt chart)',
    'Risk identification & mitigation',
    'Resource allocation',
    'Define quality assurance plan'
  ],
  Modeling: [
    'Architectural design',
    'Component‑level design',
    'Data design (database schema)',
    'Interface design (APIs)',
    'AI model prototyping',
    'UI/UX wireframing'
  ],
  Construction: [
    'Coding (frontend & backend)',
    'Unit testing',
    'Integration of IoT sensors & cameras',
    'AI model training & tuning',
    'Database setup & data migration scripts',
    'Security implementation (encryption, authentication)'
  ],
  Deployment: [
    'System integration testing',
    'User acceptance testing',
    'Production environment setup',
    'Data migration to live environment',
    'Training for city administrators',
    'System launch & monitoring plan'
  ]
}

function TaskSets() {
  // Track open/closed state for each activity (multiple can be open)
  const [openSections, setOpenSections] = useState({})

  const toggleSection = (activity) => {
    setOpenSections(prev => ({
      ...prev,
      [activity]: !prev[activity]
    }))
  }

  return (
    <section className="page task-sets">
      <h1>Task Sets for Each Framework Activity</h1>
      <div className="accordion">
        {Object.entries(taskData).map(([activity, tasks]) => (
          <div className="accordion-item" key={activity}>
            <button
              className="accordion-header"
              onClick={() => toggleSection(activity)}
              aria-expanded={!!openSections[activity]}
            >
              <span>{activity}</span>
              <span className="accordion-icon">{openSections[activity] ? '▲' : '▼'}</span>
            </button>
            {openSections[activity] && (
              <div className="accordion-body">
                <ul>
                  {tasks.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default TaskSets
