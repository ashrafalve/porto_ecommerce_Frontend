import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import { useCart } from '../context/CartContext'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()

  const [firstName, setFirstName] = useState('John')
  const [lastName, setLastName] = useState('Doe')
  const [email, setEmail] = useState('john.doe@example.com')
  const [phone, setPhone] = useState('+123 456 789')
  const [address, setAddress] = useState('123 Porto Street')
  const [city, setCity] = useState('New York')
  const [country, setCountry] = useState('United States')
  const [payment, setPayment] = useState<'card' | 'cod'>('card')

  const shipping = useMemo(() => (subtotal >= 99 || items.length === 0 ? 0 : 12), [subtotal, items.length])
  const tax = useMemo(() => subtotal * 0.08, [subtotal])
  const total = useMemo(() => subtotal + shipping + tax, [subtotal, shipping, tax])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return

    console.log('Checkout submit', {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      country,
      payment,
      total,
    })

    clearCart()
    alert('Order placed (demo). Cart cleared.')
  }

  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: 'Home', to: '/' }, { label: 'Checkout' }]} />

      <div className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="panel">
              <div style={{ fontWeight: 900, fontSize: 16 }}>Your cart is empty</div>
              <div className="muted" style={{ marginTop: 6 }}>
                Add some products before checking out.
              </div>
              <div style={{ marginTop: 12 }}>
                <Link className="btn btnPrimary" to="/shop">
                  Go to Shop
                </Link>
              </div>
            </div>
          ) : (
            <form className="checkoutGrid" onSubmit={onSubmit}>
              <div className="panel">
                <div className="panelTitle">Billing Details</div>

                <div className="formGrid">
                  <div className="field">
                    <div className="label">First Name</div>
                    <input className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Last Name</div>
                    <input className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Email</div>
                    <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Phone</div>
                    <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}>
                    <div className="label">Address</div>
                    <input className="input" value={address} onChange={(e) => setAddress(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">City</div>
                    <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
                  </div>
                  <div className="field">
                    <div className="label">Country</div>
                    <input className="input" value={country} onChange={(e) => setCountry(e.target.value)} />
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <div className="panelTitle">Payment</div>
                  <label className="filterItem">
                    <input type="radio" name="pay" checked={payment === 'card'} onChange={() => setPayment('card')} />
                    <span>Credit / Debit Card (demo)</span>
                  </label>
                  <label className="filterItem">
                    <input type="radio" name="pay" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                    <span>Cash on Delivery</span>
                  </label>
                </div>
              </div>

              <div className="panel">
                <div className="panelTitle">Your Order</div>

                <div className="orderList">
                  {items.map((i) => (
                    <div key={i.product.id} className="orderRow">
                      <div>
                        <div style={{ fontWeight: 800 }}>{i.product.title}</div>
                        <div className="muted" style={{ fontSize: 13 }}>
                          Qty: {i.qty}
                        </div>
                      </div>
                      <div style={{ fontWeight: 800 }}>${(i.qty * i.product.price).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                <div className="orderTotals">
                  <div className="orderTotalRow">
                    <span className="muted">Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <div className="orderTotalRow">
                    <span className="muted">Shipping</span>
                    <strong>${shipping.toFixed(2)}</strong>
                  </div>
                  <div className="orderTotalRow">
                    <span className="muted">Tax</span>
                    <strong>${tax.toFixed(2)}</strong>
                  </div>
                  <div className="orderTotalRow grand">
                    <span>Total</span>
                    <strong>${total.toFixed(2)}</strong>
                  </div>
                </div>

                <button type="submit" className="btn btnPrimary" style={{ width: '100%', marginTop: 12 }}>
                  Place Order
                </button>

                <div className="muted" style={{ marginTop: 10, fontSize: 13 }}>
                  Demo checkout: no payment processing.
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  )
 }
