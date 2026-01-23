import { Link } from 'react-router-dom'
import SearchBar from '../common/SearchBar'
import MiniCart from '../common/MiniCart'
import { useWishlist } from '../../hooks/useWishlist'

export default function HeaderMiddle() {
  const { count } = useWishlist()

  return (
    <div className="headerMiddle">
      <div className="container headerMiddleInner">
        <div className="logo">
          <Link to="/">Porto</Link>
        </div>

        <SearchBar />

        <div className="middleRight">
          <div className="phoneBlock">
            <small>Call us now</small>
            <strong>+123 5678 890</strong>
          </div>

          <Link className="iconBtn" to="/login" aria-label="Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </Link>
          <div style={{ position: 'relative' }}>
            <Link className="iconBtn" to="/wishlist" aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
          </div>
          <MiniCart />
        </div>
      </div>
    </div>
  )
}
