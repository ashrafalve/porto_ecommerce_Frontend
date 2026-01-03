import { useMemo, useState } from 'react'
import { useKeenSlider } from 'keen-slider/react'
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

  const list = tab === 'featured' ? featured : latest

  const [ref] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 4, spacing: 14 },
    breakpoints: {
      '(max-width: 1199px)': { slides: { perView: 3, spacing: 14 } },
      '(max-width: 991px)': { slides: { perView: 2, spacing: 12 } },
      '(max-width: 575px)': { slides: { perView: 1, spacing: 10 } },
    },
  })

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

        <div ref={ref} className="keen-slider">
          {list.map((p) => (
            <div className="keen-slider__slide" key={`${tab}-${p.id}`}>
              <ProductCard product={p} onQuickView={setQuickViewProduct} />
            </div>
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
