import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

type MegaKey = 'home' | 'categories' | 'products' | 'pages' | 'blog' | 'elements'

export default function HeaderBottom() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expanded, setExpanded] = useState<MegaKey | null>(null)
  const location = useLocation()

  const onToggleMobile = () => {
    setMobileOpen((v) => !v)
    setExpanded(null)
  }

  const onToggleItem = (key: MegaKey) => {
    setExpanded((prev) => (prev === key ? null : key))
  }

  const activePath = useMemo(() => location.pathname, [location.pathname])

  const navClass = `headerBottom ${mobileOpen ? 'mobileOpen' : ''}`

  return (
    <div className={navClass}>
      <div className="container">
        <div className="headerBottomInner">
          <button type="button" className="mobileToggle" onClick={onToggleMobile}>
            Menu
          </button>

          <ul className="nav" aria-label="Main navigation">
            <li className="navItem">
              <Link className="navLink" to="/" aria-current={activePath === '/' ? 'page' : undefined}>
                Home
              </Link>
            </li>

            <li className={`navItem ${expanded === 'categories' ? 'expanded' : ''}`}>
              <button type="button" className="navLink" onClick={() => onToggleItem('categories')}>
                Categories <span aria-hidden>▾</span>
              </button>
              <div className="megaMenu" role="menu">
                <div className="megaGrid">
                  <div>
                    <div className="megaTitle">Electronics</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop">Headphones</Link>
                      </li>
                      <li>
                        <Link to="/shop">Cameras</Link>
                      </li>
                      <li>
                        <Link to="/shop">Drones</Link>
                      </li>
                      <li>
                        <Link to="/shop">Speakers</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Computers</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop">Keyboards</Link>
                      </li>
                      <li>
                        <Link to="/shop">Mice</Link>
                      </li>
                      <li>
                        <Link to="/shop">Monitors</Link>
                      </li>
                      <li>
                        <Link to="/shop">Laptops</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Accessories</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop">Watches</Link>
                      </li>
                      <li>
                        <Link to="/shop">Earbuds</Link>
                      </li>
                      <li>
                        <Link to="/shop">Chargers</Link>
                      </li>
                      <li>
                        <Link to="/shop">Cases</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className={`navItem ${expanded === 'products' ? 'expanded' : ''}`}>
              <button type="button" className="navLink" onClick={() => onToggleItem('products')}>
                Products <span aria-hidden>▾</span>
              </button>
              <div className="megaMenu" role="menu">
                <div className="megaGrid">
                  <div>
                    <div className="megaTitle">Layouts</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop">Grid</Link>
                      </li>
                      <li>
                        <Link to="/shop">List</Link>
                      </li>
                      <li>
                        <Link to="/product/1">Product Details</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Shop</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/cart">Cart</Link>
                      </li>
                      <li>
                        <Link to="/checkout">Checkout</Link>
                      </li>
                      <li>
                        <Link to="/wishlist">Wishlist</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Special</div>
                    <ul className="megaList">
                      <li>
                        <Link className="specialLink" to="/shop">
                          Flash Deals
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop">New Arrivals</Link>
                      </li>
                      <li>
                        <Link to="/shop">Best Sellers</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className={`navItem ${expanded === 'pages' ? 'expanded' : ''}`}>
              <button type="button" className="navLink" onClick={() => onToggleItem('pages')}>
                Pages <span aria-hidden>▾</span>
              </button>
              <div className="megaMenu" role="menu">
                <div className="megaGrid">
                  <div>
                    <div className="megaTitle">Pages</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/about">About</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact</Link>
                      </li>
                      <li>
                        <Link to="/login">Login</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Account</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/wishlist">Wishlist</Link>
                      </li>
                      <li>
                        <Link to="/cart">Cart</Link>
                      </li>
                      <li>
                        <Link to="/checkout">Checkout</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">More</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop">Shop</Link>
                      </li>
                      <li>
                        <Link to="/blog">Blog</Link>
                      </li>
                      <li>
                        <Link to="/">Home</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className="navItem">
              <Link className="navLink" to="/blog">
                Blog
              </Link>
            </li>

            <li className="navItem">
              <Link className="navLink" to="/shop">
                Shop
              </Link>
            </li>
          </ul>

          <Link className="navLink specialLink" to="/shop">
            Special Offer!
          </Link>
        </div>
      </div>
    </div>
  )
}
