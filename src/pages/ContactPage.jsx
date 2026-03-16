import { useState } from 'react'
import './ContactPage.css'

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <main className="page contact-page">
      <header className="page-header">
        <span className="page-label">Contact</span>
        <h1 className="page-title">Get in Touch</h1>
      </header>

      <section className="contact-content">
        <p className="contact-intro">
          Have a project in mind or want to say hello? Send me a message and I'll get back to you.
        </p>

        <div className="contact-grid">
          <div className="contact-card contact-info">
            <h2 className="section-title">Contact info</h2>
            <p className="contact-detail">
              <strong>Email</strong>
              <a href="mailto:hello@example.com">sabareeshdinakaran@gmail.com</a>
            </p>
            <p className="contact-detail">
              <strong>Location</strong>
              <span>Leander, Texas</span>
            </p>
          </div>

          <div className="contact-card contact-form-wrapper">
            <h2 className="section-title">Send a message</h2>
            {submitted ? (
              <p className="contact-success">
                Thanks! Your message has been sent. I'll be in touch soon.
              </p>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label className="form-label">
                  Name
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </label>
                <label className="form-label">
                  Email
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </label>
                <label className="form-label">
                  Message
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    className="form-input form-textarea"
                    rows={4}
                    required
                  />
                </label>
                <button type="submit" className="form-submit">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <p>© {new Date().getFullYear()} — Built with React</p>
      </footer>
    </main>
  )
}
