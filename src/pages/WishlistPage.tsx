import { useState } from 'react'
import PageHeader from '../components/common/PageHeader'
import ProductCard from '../components/common/ProductCard'
import QuickViewModal from '../components/common/QuickViewModal'
import { useWishlist } from '../hooks/useWishlist'
import type { Product } from '../types'

export default function WishlistPage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const { items } = useWishlist()

  const list = items.map((item) => item.product)

  return (
    <>
      <PageHeader title="Wishlist" crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="section">
        <div className="container">
          <div className="panel">
            <div className="panelTitle">Saved Items ({list.length})</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {list.length === 0 ? 'Your wishlist is empty. Start shopping and add items to your wishlist!' : 'Items you\'ve saved to your wishlist.'}
            </div>
          </div>

          {list.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 20px' }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <h3 style={{ color: '#777', margin: '0 0 10px' }}>No items in wishlist</h3>
              <p style={{ color: '#999', margin: '0 0 20px' }}>Browse our products and add items you love to your wishlist</p>
              <a href="/shop" className="btn btnPrimary">Continue Shopping</a>
            </div>
          ) : (
            <div className="productGrid" style={{ marginTop: 14 }}>
              {list.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          )}
        </div>
      </div>

      <QuickViewModal
        open={quickViewProduct != null}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  )
 }
