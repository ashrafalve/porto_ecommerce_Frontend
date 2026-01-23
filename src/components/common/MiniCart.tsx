import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'

export default function MiniCart() {
  const { items, totalQty, subtotal, removeItem, clearCart } = useCart()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = rootRef.current
      if (!el) return
      if (e.target instanceof Node && !el.contains(e.target)) setOpen(false)
    }

    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const formattedSubtotal = useMemo(
    () => `$${subtotal.toFixed(2)}`,
    [subtotal],
  )

  return (
    <div className={`miniCart ${open ? 'open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="iconBtn"
        aria-label="Cart"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <span className="badge">{totalQty}</span>
      </button>

      <div className="cartDropdown" role="dialog" aria-label="Cart dropdown">
        {items.length === 0 ? (
          <div style={{ color: '#777', fontSize: 13 }}>Your cart is empty.</div>
        ) : (
          <>
            <div>
              {items.slice(0, 3).map((item) => (
                <div className="cartItem" key={item.product.id}>
                  <div className="cartThumb">
                    <img src={item.product.image} alt={item.product.imageAlt ?? ''} />
                  </div>
                  <div className="cartMeta">
                    <div>{item.product.title}</div>
                    <small>
                      {item.qty} × ${item.product.price.toFixed(2)}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="cartRemove"
                    aria-label="Remove"
                    onClick={() => removeItem(item.product.id)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="cartSummary">
              <strong>Subtotal:</strong>
              <strong>{formattedSubtotal}</strong>
            </div>

            <div className="cartActions">
              <Link className="btn" to="/cart" onClick={() => setOpen(false)}>
                View Cart
              </Link>
              <Link
                className="btn btnPrimary"
                to="/checkout"
                onClick={() => setOpen(false)}
              >
                Checkout
              </Link>
              <button type="button" className="btn" onClick={clearCart}>
                Clear
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
