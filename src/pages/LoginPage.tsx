import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'

export default function LoginPage() {
  const [email, setEmail] = useState('john.doe@example.com')
  const [password, setPassword] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Login submit', { email })
    alert('Logged in (demo).')
  }

  return (
    <>
      <PageHeader title="Login" crumbs={[{ label: 'Home', to: '/' }, { label: 'Login' }]} />

      <div className="section">
        <div className="container">
          <div className="twoCol">
            <div className="panel">
              <div className="panelTitle">Returning Customer</div>
              <form onSubmit={onSubmit} className="stack">
                <div className="field">
                  <div className="label">Email</div>
                  <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="field">
                  <div className="label">Password</div>
                  <input
                    className="input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <button className="btn btnPrimary" type="submit">
                  Sign In
                </button>
                <div className="muted" style={{ fontSize: 13 }}>
                  Demo login. No real authentication.
                </div>
              </form>
            </div>

            <div className="panel">
              <div className="panelTitle">New Customer</div>
              <div className="muted" style={{ marginTop: 6 }}>
                Create an account to track orders, save products to your wishlist, and checkout faster.
              </div>
              <div className="featureList" style={{ marginTop: 12 }}>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Faster checkout</span>
                </div>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Save items to wishlist</span>
                </div>
                <div className="featureRow">
                  <span className="dot" />
                  <span>Order history</span>
                </div>
              </div>

              <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link className="btn" to="/signup">
                  Create Account
                </Link>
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
