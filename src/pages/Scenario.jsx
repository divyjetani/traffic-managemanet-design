import './Scenario.css'

function Scenario() {
  return (
    <section className="page scenario">
      <h1>Project Scenario</h1>
      <div className="scenario-text">
        <p>
          The Municipal Corporation of Metro City is facing severe traffic congestion, frequent road accidents,
          delayed emergency services, and increasing air pollution due to inefficient traffic management.
          The existing traffic control system is outdated, unable to adapt to real‑time conditions, and lacks
          integration with modern technologies.
        </p>
        <p>
          The proposed Smart City Traffic Management System (SCTMS) should:
        </p>
        <ul>
          <li>Collect real‑time traffic data from cameras, IoT sensors, GPS, and drones.</li>
          <li>Detect congestion and accidents using AI algorithms.</li>
          <li>Dynamically adjust traffic signal timings across the city.</li>
          <li>Provide alternate route recommendations to drivers via a mobile app.</li>
          <li>Give emergency vehicles priority override at signals.</li>
          <li>Generate comprehensive traffic analysis reports for city administrators.</li>
          <li>Integrate weather services to handle rain, fog, and adverse conditions.</li>
          <li>Send emergency alerts to citizens and nearby hospitals.</li>
          <li>Store historical data for long‑term prediction and planning.</li>
          <li>Ensure high security and 24×7 availability.</li>
        </ul>
      </div>
      <div className="highlight-box">
        <p><strong>Deadline:</strong> 12 months, <strong>Fixed Budget</strong>, <strong>Multidisciplinary Team</strong></p>
      </div>
    </section>
  )
}

export default Scenario
