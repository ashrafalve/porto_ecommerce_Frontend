import { useState, type FormEvent } from 'react'
import PageHeader from '../components/common/PageHeader'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Contact submit', { name, email, message })
    alert('Message sent (demo).')
    setMessage('')
  }

  return (
    <>
      <PageHeader title="Contact" crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <div className="section">
        <div className="container">
          <div className="twoCol">
            <div className="panel">
              <div className="panelTitle">Contact Information</div>
              <div className="contactInfo">
                <div className="contactRow">
                  <div className="contactIcon">📍</div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Address</div>
                    <div className="muted" style={{ marginTop: 4 }}>123 Porto Street, New York, NY</div>
                  </div>
                </div>
                <div className="contactRow">
                  <div className="contactIcon">☎</div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Phone</div>
                    <div className="muted" style={{ marginTop: 4 }}>+123 5678 890</div>
                  </div>
                </div>
                <div className="contactRow">
                  <div className="contactIcon">✉</div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Email</div>
                    <div className="muted" style={{ marginTop: 4 }}>support@example.com</div>
                  </div>
                </div>
              </div>

              <div className="mapPlaceholder" aria-label="Map placeholder">
                Map Placeholder
              </div>
            </div>

            <div className="panel">
              <div className="panelTitle">Send Us a Message</div>
              <form onSubmit={onSubmit} className="stack">
                <div className="field">
                  <div className="label">Name</div>
                  <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </div>
                <div className="field">
                  <div className="label">Email</div>
                  <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
                <div className="field">
                  <div className="label">Message</div>
                  <textarea
                    className="textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    rows={6}
                  />
                </div>
                <button className="btn btnPrimary" type="submit">
                  Send Message
                </button>
                <div className="muted" style={{ fontSize: 13 }}>
                  Demo contact form.
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
 }
