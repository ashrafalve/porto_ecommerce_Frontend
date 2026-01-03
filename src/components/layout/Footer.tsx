import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footerGrid">
          <div>
            <h4>Porto eCommerce</h4>
            <small>
              A pixel-close React + Vite clone layout inspired by Porto Demo 14.
            </small>
          </div>

          <div>
            <h4>Account</h4>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/login">Login</Link>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/cart">Cart</Link>
            </div>
          </div>

          <div>
            <h4>Company</h4>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/blog">Blog</Link>
            </div>
          </div>

          <div>
            <h4>Help</h4>
            <div style={{ display: 'grid', gap: 8 }}>
              <a href="#">Shipping</a>
              <a href="#">Returns</a>
              <a href="#">Privacy</a>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <small>© {new Date().getFullYear()} Porto Clone. All rights reserved.</small>
        </div>
      </div>
    </footer>
  )
}
