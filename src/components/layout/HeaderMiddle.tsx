import { Link } from 'react-router-dom'
import SearchBar from '../common/SearchBar'
import MiniCart from '../common/MiniCart'

export default function HeaderMiddle() {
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
            👤
          </Link>
          <Link className="iconBtn" to="/wishlist" aria-label="Wishlist">
            ♡
          </Link>
          <MiniCart />
        </div>
      </div>
    </div>
  )
}
