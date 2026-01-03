import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, subtotal, removeItem, clearCart } = useCart()

  return (
    <div className="section">
      <div className="container">
        <h1 className="sectionTitle">Cart Page</h1>

        {items.length === 0 ? (
          <div className="muted" style={{ fontSize: 14 }}>
            Your cart is empty.{' '}
            <Link to="/shop" style={{ color: '#0a7ddd', fontWeight: 800 }}>
              Go shopping
            </Link>
            .
          </div>
        ) : (
          <>
            <div className="cartList">
              {items.map((i) => (
                <div key={i.product.id} className="cartRow">
                  <img src={i.product.image} alt={i.product.imageAlt ?? i.product.title} />
                  <div>
                    <div style={{ fontWeight: 800 }}>{i.product.title}</div>
                    <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                      Qty: {i.qty} · ${i.product.price.toFixed(2)}
                    </div>
                  </div>
                  <button type="button" className="btn" onClick={() => removeItem(i.product.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
 
            <div className="cartFooter">
              <strong>Subtotal: ${subtotal.toFixed(2)}</strong>
              <div className="cartFooterActions">
                <button type="button" className="btn" onClick={clearCart}>
                  Clear Cart
                </button>
                <Link className="btn btnPrimary" to="/checkout">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
