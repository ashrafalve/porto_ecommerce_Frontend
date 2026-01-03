import { Link } from 'react-router-dom'

export default function HeaderTop() {
  return (
    <div className="headerTop">
      <div className="container headerTopInner">
        <div className="headerTopLeft">
          <select aria-label="Language">
            <option>ENG</option>
            <option>ESP</option>
            <option>FRA</option>
          </select>
          <select aria-label="Currency">
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
          </select>
        </div>

        <div className="headerTopRight">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/blog">Blog</Link>
        </div>
      </div>
    </div>
  )
}
