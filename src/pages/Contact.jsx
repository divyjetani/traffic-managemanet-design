import './Contact.css'

function Contact() {
  return (
    <section className="page contact">
      <h1>Contact / About</h1>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Your email" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="4" placeholder="Your message"></textarea>
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
      <p className="disclaimer">
        This website is a static case study presentation. No data is collected.
      </p>
      <address className="address">
        Metro City Municipal Corporation<br />
        123 Urban Plaza, Metro City, 560001<br />
        Email: smartcity@metro.gov
      </address>
    </section>
  )
}

export default Contact
