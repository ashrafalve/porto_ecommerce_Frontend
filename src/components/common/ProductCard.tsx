import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import type { Product } from '../../types'

interface Props {
  product: Product
  onQuickView: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: Props) {
  const { addItem } = useCart()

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
          <button type="button" className="iconAction" aria-label="Wishlist">
            ♡
          </button>
          <button
            type="button"
            className="iconAction"
            aria-label="Quick view"
            onClick={() => onQuickView(product)}
          >
            👁
          </button>
          <Link className="btn" to={`/product/${product.id}`} style={{ flex: 1 }}>
            SELECT OPTIONS
          </Link>
        </div>
      </div>
    </div>
  )
}
