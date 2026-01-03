import { useMemo, useState } from 'react'
import PageHeader from '../components/common/PageHeader'
import ProductCard from '../components/common/ProductCard'
import QuickViewModal from '../components/common/QuickViewModal'
import { products } from '../data/products'
import type { Product } from '../types'

const wishlistIds = ['2', '5', '7', '1']

export default function WishlistPage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const list = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]))
    return wishlistIds.map((id) => map.get(id)).filter(Boolean) as Product[]
  }, [])

  return (
    <>
      <PageHeader title="Wishlist" crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="section">
        <div className="container">
          <div className="panel">
            <div className="panelTitle">Saved Items</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Demo wishlist (static). Add to cart works.
            </div>
          </div>

          <div className="productGrid" style={{ marginTop: 14 }}>
            {list.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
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
