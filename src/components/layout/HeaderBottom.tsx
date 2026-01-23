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

  const closeMenu = () => {
    setMobileOpen(false)
    setExpanded(null)
  }

  return (
    <div className={navClass}>
      {mobileOpen && (
        <div 
          className="mobileBackdrop" 
          onClick={closeMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 99
          }}
        />
      )}
      <div className="container">
        <div className="headerBottomInner">
          <button type="button" className="mobileToggle" onClick={onToggleMobile}>
            {mobileOpen ? '✕' : 'Menu'}
          </button>

          <ul className="nav" aria-label="Main navigation">
            {mobileOpen && (
              <div className="mobileCloseBtn" onClick={closeMenu}>
                ✕
              </div>
            )}
            <li className="navItem">
              <Link 
                className="navLink" 
                to="/" 
                aria-current={activePath === '/' ? 'page' : undefined}
                onClick={mobileOpen ? closeMenu : undefined}
              >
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
                        <Link to="/shop?cat=Headphones" onClick={mobileOpen ? closeMenu : undefined}>Headphones</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Cameras" onClick={mobileOpen ? closeMenu : undefined}>Cameras</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Drones" onClick={mobileOpen ? closeMenu : undefined}>Drones</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Audio" onClick={mobileOpen ? closeMenu : undefined}>Speakers</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Computers</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop?cat=Keyboards" onClick={mobileOpen ? closeMenu : undefined}>Keyboards</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Mice" onClick={mobileOpen ? closeMenu : undefined}>Mice</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Monitors" onClick={mobileOpen ? closeMenu : undefined}>Monitors</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Laptops" onClick={mobileOpen ? closeMenu : undefined}>Laptops</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Accessories</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop?cat=Watches" onClick={mobileOpen ? closeMenu : undefined}>Watches</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Earbuds" onClick={mobileOpen ? closeMenu : undefined}>Earbuds</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Chargers" onClick={mobileOpen ? closeMenu : undefined}>Chargers</Link>
                      </li>
                      <li>
                        <Link to="/shop?cat=Cases" onClick={mobileOpen ? closeMenu : undefined}>Cases</Link>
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
                        <Link to="/shop" onClick={mobileOpen ? closeMenu : undefined}>Grid</Link>
                      </li>
                      <li>
                        <Link to="/shop" onClick={mobileOpen ? closeMenu : undefined}>List</Link>
                      </li>
                      <li>
                        <Link to="/product/1" onClick={mobileOpen ? closeMenu : undefined}>Product Details</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Shop</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/cart" onClick={mobileOpen ? closeMenu : undefined}>Cart</Link>
                      </li>
                      <li>
                        <Link to="/checkout" onClick={mobileOpen ? closeMenu : undefined}>Checkout</Link>
                      </li>
                      <li>
                        <Link to="/wishlist" onClick={mobileOpen ? closeMenu : undefined}>Wishlist</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Special</div>
                    <ul className="megaList">
                      <li>
                        <Link className="specialLink" to="/shop" onClick={mobileOpen ? closeMenu : undefined}>
                          Flash Deals
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop" onClick={mobileOpen ? closeMenu : undefined}>New Arrivals</Link>
                      </li>
                      <li>
                        <Link to="/shop" onClick={mobileOpen ? closeMenu : undefined}>Best Sellers</Link>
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
                        <Link to="/about" onClick={mobileOpen ? closeMenu : undefined}>About</Link>
                      </li>
                      <li>
                        <Link to="/contact" onClick={mobileOpen ? closeMenu : undefined}>Contact</Link>
                      </li>
                      <li>
                        <Link to="/login" onClick={mobileOpen ? closeMenu : undefined}>Login</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">Account</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/wishlist" onClick={mobileOpen ? closeMenu : undefined}>Wishlist</Link>
                      </li>
                      <li>
                        <Link to="/cart" onClick={mobileOpen ? closeMenu : undefined}>Cart</Link>
                      </li>
                      <li>
                        <Link to="/checkout" onClick={mobileOpen ? closeMenu : undefined}>Checkout</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="megaTitle">More</div>
                    <ul className="megaList">
                      <li>
                        <Link to="/shop" onClick={mobileOpen ? closeMenu : undefined}>Shop</Link>
                      </li>
                      <li>
                        <Link to="/blog" onClick={mobileOpen ? closeMenu : undefined}>Blog</Link>
                      </li>
                      <li>
                        <Link to="/" onClick={mobileOpen ? closeMenu : undefined}>Home</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className="navItem">
              <Link className="navLink" to="/blog" onClick={mobileOpen ? closeMenu : undefined}>
                Blog
              </Link>
            </li>

            <li className="navItem">
              <Link className="navLink" to="/shop" onClick={mobileOpen ? closeMenu : undefined}>
                Shop
              </Link>
            </li>
          </ul>

          {mobileOpen && (
            <Link className="navLink specialLink" to="/shop" onClick={closeMenu} style={{
              padding: '14px 24px',
              borderTop: '2px solid var(--primary)',
              marginTop: 'auto',
              background: 'linear-gradient(90deg, rgba(122, 169, 60, 0.1) 0%, rgba(122, 169, 60, 0.05) 100%)'
            }}>
              🎉 Special Offer!
            </Link>
          )}
          {!mobileOpen && (
            <Link className="navLink specialLink" to="/shop">
              Special Offer!
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
