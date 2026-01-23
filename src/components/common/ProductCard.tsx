import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import type { Product } from '../../types'

interface Props {
  product: Product
  onQuickView: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: Props) {
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()

  const ratingPercent = Math.max(0, Math.min(100, (product.rating / 5) * 100))

  return (
    <div className="productCard">
      <div className="productMedia">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.imageAlt ?? product.title} />
        </Link>

        {product.badges && product.badges.length > 0 ? (
          <div className="productBadges">
            {product.badges.map((b) => (
              <span
                key={b}
                className={`badgePill ${b === 'HOT' ? 'gray' : ''}`}
              >
                {b}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="productBody">
        <div className="productCats">{product.categories.join(', ')}</div>
        <div className="productTitle">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </div>

        <div className="rating" aria-label={`Rating ${product.rating} out of 5`}>
          <div className="ratingFill" style={{ width: `${ratingPercent}%` }} />
        </div>

        <div className="priceRow">
          <div className="price">${product.price.toFixed(2)}</div>
          {product.oldPrice != null ? (
            <div className="oldPrice">${product.oldPrice.toFixed(2)}</div>
          ) : null}
        </div>
      </div>

      <div className="productActions">
        <button type="button" className="btn btnPrimary" onClick={() => addItem(product)}>
          ADD TO CART
        </button>

        <div className="actionRow">
          <button 
            type="button" 
            className="iconAction" 
            aria-label="Wishlist"
            onClick={() => {
              if (isInWishlist(product.id)) {
                removeFromWishlist(product.id)
              } else {
                addToWishlist(product)
              }
            }}
            style={{ color: isInWishlist(product.id) ? 'var(--primary)' : 'currentColor' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button
            type="button"
            className="iconAction"
            aria-label="Quick view"
            onClick={() => onQuickView(product)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <Link className="btn" to={`/product/${product.id}`} style={{ flex: 1 }}>
            SELECT OPTIONS
          </Link>
        </div>
      </div>
    </div>
  )
}
