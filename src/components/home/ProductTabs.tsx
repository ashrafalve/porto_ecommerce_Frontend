import { useMemo, useState } from 'react'
import ProductCard from '../common/ProductCard'
import QuickViewModal from '../common/QuickViewModal'
import { featuredProductIds, latestProductIds, products } from '../../data/products'
import type { Product } from '../../types'

type TabKey = 'featured' | 'latest'

function useProductsByIds(ids: string[]) {
  return useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]))
    return ids.map((id) => map.get(id)).filter(Boolean) as Product[]
  }, [ids])
}

export default function ProductTabs() {
  const [tab, setTab] = useState<TabKey>('featured')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const featured = useProductsByIds(featuredProductIds)
  const latest = useProductsByIds(latestProductIds)

  const list = (tab === 'featured' ? featured : latest).slice(0, 4)

  return (
    <div className="section">
      <div className="container">
        <div className="tabs">
          <button
            type="button"
            className={`tabBtn ${tab === 'featured' ? 'active' : ''}`}
            onClick={() => setTab('featured')}
          >
            Featured Products
          </button>
          <button
            type="button"
            className={`tabBtn ${tab === 'latest' ? 'active' : ''}`}
            onClick={() => setTab('latest')}
          >
            Latest Products
          </button>
        </div>

        <div className="productGrid">
          {list.map((p) => (
            <ProductCard key={`${tab}-${p.id}`} product={p} onQuickView={setQuickViewProduct} />
          ))}
        </div>

        <QuickViewModal
          open={quickViewProduct != null}
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      </div>
    </div>
  )
}
