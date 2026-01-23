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
                  <div className="contactIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Address</div>
                    <div className="muted" style={{ marginTop: 4 }}>123 Porto Street, New York, NY</div>
                  </div>
                </div>
                <div className="contactRow">
                  <div className="contactIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Phone</div>
                    <div className="muted" style={{ marginTop: 4 }}>+123 5678 890</div>
                  </div>
                </div>
                <div className="contactRow">
                  <div className="contactIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 7-10 5L2 7"/>
                    </svg>
                  </div>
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
