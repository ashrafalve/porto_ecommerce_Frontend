import { Link, useParams } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { products } from '../data/products'

export default function ProductPage() {
  const { id } = useParams()
  const { addItem: addToCart } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  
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

  const ratingPercent = Math.max(0, Math.min(100, (product.rating / 5) * 100))
  const isInWishlistLocal = isInWishlist(product.id)

  // Placeholder reviews data
  const reviews = [
    {
      id: '1',
      author: 'John D.',
      rating: 5,
      date: '2024-01-15',
      comment: 'Excellent product! Great quality and fast shipping. Highly recommend.'
    },
    {
      id: '2', 
      author: 'Sarah M.',
      rating: 4,
      date: '2024-01-10',
      comment: 'Good product overall. Works as expected. Minor issues with packaging.'
    },
    {
      id: '3',
      author: 'Mike R.',
      rating: 5,
      date: '2024-01-05',
      comment: 'Perfect! Exactly what I was looking for. Will buy again.'
    }
  ]

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length

  return (
    <>
      <div className="section">
        <div className="container productPage">
          <div className="modalGrid">
            {/* Product Images Section */}
            <div>
              {/* Main Product Image */}
              <div 
                className="productMedia" 
                style={{ 
                  marginBottom: '12px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <img 
                  src={product.image} 
                  alt={product.imageAlt ?? product.title}
                  style={{ 
                    width: '100%', 
                    height: '500px', 
                    objectFit: 'contain', 
                    display: 'block'
                  }}
                />
                <div className="bannerOverlay" style={{ 
                  bottom: '15px', 
                  right: '15px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  color: '#fff',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                    <path d="M11 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0"></path>
                  </svg>
                  Zoom
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {[1, 2, 3, 4].map((thumb) => (
                  <div 
                    key={thumb} 
                    className="productMedia"
                    style={{ 
                      cursor: 'pointer',
                      border: thumb === 1 ? '2px solid var(--primary)' : '2px solid var(--border)',
                      transition: 'all 0.2s ease',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      if (thumb !== 1) {
                        e.currentTarget.style.borderColor = 'var(--primary)'
                        e.currentTarget.style.transform = 'scale(1.05)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (thumb !== 1) {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.transform = 'scale(1)'
                      }
                    }}
                  >
                    <img 
                      src={thumb === 1 ? product.image : `https://placehold.co/600x600/png?text=Image${thumb}`}
                      alt={`Thumbnail ${thumb}`}
                      style={{ 
                        width: '100%', 
                        height: '100px', 
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details Section */}
            <div>
              <div className="muted" style={{ fontSize: 13 }}>
                {product.categories.join(' / ')}
              </div>
              
              <h1 style={{ margin: '8px 0', fontSize: '24px', fontWeight: '800', lineHeight: '1.2' }}>
                {product.title}
              </h1>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '12px 0' }}>
                <div className="rating" style={{ width: '100px', height: '18px' }}>
                  <div className="ratingFill" style={{ width: `${ratingPercent}%` }} />
                </div>
                <span style={{ fontSize: '14px', color: '#777' }}>
                  {product.rating.toFixed(1)} ({reviews.length} reviews)
                </span>
              </div>

              {/* Price */}
              <div style={{ margin: '16px 0' }}>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#333' }}>
                  ${product.price.toFixed(2)}
                </div>
                {product.oldPrice != null && (
                  <div style={{ 
                    textDecoration: 'line-through', 
                    color: '#999', 
                    fontSize: '16px',
                    marginTop: '4px'
                  }}>
                    ${product.oldPrice.toFixed(2)}
                    <span style={{ 
                      marginLeft: '8px', 
                      color: '#7AA93C', 
                      fontSize: '14px',
                      textDecoration: 'none',
                      fontWeight: 'bold'
                    }}>
                      Save ${(product.oldPrice - product.price).toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              {/* Badges */}
              {product.badges && product.badges.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', margin: '16px 0' }}>
                  {product.badges.map((badge) => (
                    <span 
                      key={badge}
                      className="badgePill"
                      style={{ fontSize: '12px' }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}

              {/* Short Description */}
              <div style={{ margin: '20px 0', lineHeight: '1.6', color: '#555' }}>
                Experience premium quality with this exceptional product. Designed for maximum performance and durability, 
                it combines innovative features with user-friendly operation. Perfect for both everyday use and special occasions.
              </div>

              {/* Stock Status */}
              <div style={{ margin: '16px 0' }}>
                <span style={{ 
                  background: '#e7f5e7', 
                  color: '#7AA93C', 
                  padding: '6px 12px', 
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4"></polyline>
                    <path d="M20 17a5 5 0 0 1-10 0"></path>
                  </svg>
                  In Stock - Ready to Ship
                </span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px', margin: '24px 0', flexWrap: 'wrap' }}>
                <button 
                  className="btn btnPrimary"
                  style={{ 
                    fontSize: '14px', 
                    padding: '10px 20px',
                    minWidth: '140px'
                  }}
                  onClick={() => addToCart(product)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }}>
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  Add to Cart
                </button>
                
                <button 
                  className="btn"
                  style={{ 
                    fontSize: '14px', 
                    padding: '10px 16px',
                    minWidth: '140px'
                  }}
                  onClick={() => {
                    if (isInWishlistLocal) {
                      removeFromWishlist(product.id)
                    } else {
                      addToWishlist(product)
                    }
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={isInWishlistLocal ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  {isInWishlistLocal ? 'Remove' : 'Add to Wishlist'}
                </button>
              </div>

              {/* Product Features */}
              <div style={{ marginTop: '32px' }}>
                <h4 style={{ margin: '0 0 16px', fontSize: '16px' }}>Key Features</h4>
                <div className="featureList">
                  <div className="featureRow">
                    <div className="dot"></div>
                    Premium quality materials
                  </div>
                  <div className="featureRow">
                    <div className="dot"></div>
                    1 year manufacturer warranty
                  </div>
                  <div className="featureRow">
                    <div className="dot"></div>
                    Free shipping on orders over $99
                  </div>
                  <div className="featureRow">
                    <div className="dot"></div>
                    30-day return policy
                  </div>
                  <div className="featureRow">
                    <div className="dot"></div>
                    24/7 customer support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description Section */}
      <div className="section" style={{ background: '#f9f9f9' }}>
        <div className="container">
          <h2 className="sectionTitle">Product Description</h2>
          <div style={{ lineHeight: '1.8', color: '#333' }}>
            <p style={{ marginBottom: '16px' }}>
              Discover the perfect blend of innovation and functionality with this premium {product.title}. 
              Engineered with precision and attention to detail, this product delivers exceptional performance 
              that exceeds expectations in every aspect.
            </p>
            <p style={{ marginBottom: '16px' }}>
              <strong>Key Specifications:</strong> Advanced technology meets user-friendly design in this versatile solution. 
              Whether you're a professional or enthusiast, you'll appreciate the thoughtful engineering 
              and robust construction that ensures long-lasting reliability.
            </p>
            <h4 style={{ margin: '24px 0 12px', fontSize: '18px' }}>What's in the Box?</h4>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
              <li>Main product unit</li>
              <li>Quick start guide</li>
              <li>USB charging cable</li>
              <li>Protective carrying case</li>
              <li>1-year warranty card</li>
            </ul>
            <p style={{ marginTop: '16px' }}>
              <strong>Care Instructions:</strong> Clean with soft cloth, avoid exposure to extreme temperatures, 
              and store in the provided protective case when not in use. Regular maintenance ensures optimal performance.
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="section">
        <div className="container">
          <h2 className="sectionTitle">Customer Reviews</h2>
          
          <div className="twoCol">
            {/* Review Summary */}
            <div className="panel">
              <h4 style={{ margin: '0 0 16px' }}>Rating Summary</h4>
              <div style={{ textAlign: 'center', margin: '20px 0' }}>
                <div style={{ fontSize: '48px', fontWeight: '900', color: '#7AA93C' }}>
                  {averageRating.toFixed(1)}
                </div>
                <div className="rating" style={{ width: '150px', height: '24px', margin: '12px auto' }}>
                  <div className="ratingFill" style={{ width: `${(averageRating / 5) * 100}%` }} />
                </div>
                <div style={{ fontSize: '14px', color: '#777', marginTop: '8px' }}>
                  Based on {reviews.length} reviews
                </div>
              </div>
              
              <div className="muted" style={{ fontSize: '13px' }}>
                Verified purchase reviews from real customers
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="panel">
              <h4 style={{ margin: '0 0 16px' }}>Recent Reviews</h4>
              <div className="stack" style={{ gap: '20px' }}>
                {reviews.map((review) => (
                  <div key={review.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '16px' }}>{review.author}</strong>
                      <span style={{ color: '#777', fontSize: '14px' }}>
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="rating" style={{ width: '100px', height: '16px', marginBottom: '12px' }}>
                      <div className="ratingFill" style={{ width: `${(review.rating / 5) * 100}%` }} />
                    </div>
                    <p style={{ margin: '0', lineHeight: '1.6', color: '#555' }}>
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
              
              <button className="btn" style={{ marginTop: '16px' }}>
                Load More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
