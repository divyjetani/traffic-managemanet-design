import './WorkProducts.css'

const deliverables = [
  { activity: 'Communication', items: ['Requirements document', 'Stakeholder register', 'Feasibility report'] },
  { activity: 'Planning', items: ['Project plan', 'Risk register', 'Schedule (Gantt)', 'Resource plan', 'Quality plan'] },
  { activity: 'Modeling', items: ['Software architecture document', 'Design mockups', 'Data model', 'AI model design', 'Prototype'] },
  { activity: 'Construction', items: ['Source code', 'Unit test cases', 'Database schema', 'Trained AI model', 'API documentation'] },
  { activity: 'Deployment', items: ['Deployment plan', 'Test reports', 'User manual', 'Training material', 'Support & maintenance plan'] }
]

function WorkProducts() {
  return (
    <section className="page work-products">
      <h1>Work Products (Deliverables)</h1>
      <div className="deliverables-grid">
        {deliverables.map((d, idx) => (
          <div className="deliverable-card" key={idx}>
            <h3>{d.activity}</h3>
            <ul>
              {d.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WorkProducts
