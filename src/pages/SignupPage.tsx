import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'

export default function SignupPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newsletter, setNewsletter] = useState(true)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match (demo).')
      return
    }

    console.log('Signup submit', {
      firstName,
      lastName,
      email,
      newsletter,
    })

    alert('Account created (demo).')
  }

  return (
    <>
      <PageHeader title="Sign Up" crumbs={[{ label: 'Home', to: '/' }, { label: 'Sign Up' }]} />

      <div className="section">
        <div className="container">
          <div className="twoCol">
            <div className="panel">
              <div className="panelTitle">Create Account</div>

              <form className="stack" onSubmit={onSubmit}>
                <div className="formGrid">
                  <div className="field">
                    <div className="label">First Name</div>
                    <input className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Last Name</div>
                    <input className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  </div>
                </div>

                <div className="field">
                  <div className="label">Email</div>
                  <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>

                <div className="formGrid">
                  <div className="field">
                    <div className="label">Password</div>
                    <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Confirm Password</div>
                    <input className="input" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  </div>
                </div>

                <label className="filterItem">
                  <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} />
                  <span>Subscribe to newsletter (demo)</span>
                </label>

                <button className="btn btnPrimary" type="submit">
                  Create Account
                </button>

                <div className="muted" style={{ fontSize: 13 }}>
                  Demo sign up. No real user storage.
                </div>

                <div style={{ marginTop: 6 }}>
                  Already have an account?{' '}
                  <Link to="/login" style={{ color: '#0a7ddd', fontWeight: 800 }}>
                    Login
                  </Link>
                </div>
              </form>
            </div>

            <div className="panel">
              <div className="panelTitle">Member Benefits</div>
              <div className="muted" style={{ marginTop: 6 }}>
                Create an account to get a better shopping experience.
              </div>

              <div className="featureList" style={{ marginTop: 12 }}>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Track orders and shipping</span>
                </div>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Save products to wishlist</span>
                </div>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Exclusive member deals</span>
                </div>
              </div>

              <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link className="btn" to="/shop">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
