import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="section">
        <div className="container">
          <h1 className="sectionTitle">Product Not Found</h1>
          <Link className="btn" to="/shop">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="sectionTitle">{product.title}</h1>
        <div className="pageGrid">
          <img
            src={product.image}
            alt={product.imageAlt ?? product.title}
            className="pageImage"
          />
          <div>
            <div className="muted" style={{ fontSize: 13 }}>
              {product.categories.join(', ')}
            </div>
            <div style={{ marginTop: 10, fontWeight: 800, fontSize: 20 }}>
              ${product.price.toFixed(2)}
            </div>
            {product.oldPrice != null ? (
              <div className="muted" style={{ textDecoration: 'line-through', marginTop: 4 }}>
                ${product.oldPrice.toFixed(2)}
              </div>
            ) : null}
            <div style={{ marginTop: 12, color: '#555', fontSize: 14 }}>
              Product page placeholder (images, reviews, description sections can be added later).
            </div>
            <div style={{ marginTop: 14 }}>
              <Link className="btn btnPrimary" to="/cart">
                Go to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
