import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import ProductCard from '../components/common/ProductCard'
import QuickViewModal from '../components/common/QuickViewModal'
import { products } from '../data/products'
import type { Product } from '../types'

type SortKey = 'featured' | 'price_asc' | 'price_desc' | 'rating'

function uniqueCategories() {
  const set = new Set<string>()
  for (const p of products) {
    for (const c of p.categories) set.add(c)
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b))
}

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const catParam = (params.get('cat') ?? '').trim()

  const [selectedCategory, setSelectedCategory] = useState<string>(catParam)
  const [sort, setSort] = useState<SortKey>('featured')
  const [minPrice, setMinPrice] = useState<number>(0)
  const [maxPrice, setMaxPrice] = useState<number>(400)

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  // Sync selectedCategory with URL parameter
  useEffect(() => {
    setSelectedCategory(catParam)
  }, [catParam])

  const categories = useMemo(() => uniqueCategories(), [])

  const filtered = useMemo(() => {
    const term = q.toLowerCase()

    return products
      .filter((p) => {
        if (selectedCategory && !p.categories.includes(selectedCategory)) return false
        if (term) {
          const haystack = `${p.title} ${p.categories.join(' ')}`.toLowerCase()
          if (!haystack.includes(term)) return false
        }
        if (p.price < minPrice || p.price > maxPrice) return false
        return true
      })
      .slice()
      .sort((a, b) => {
        if (sort === 'price_asc') return a.price - b.price
        if (sort === 'price_desc') return b.price - a.price
        if (sort === 'rating') return b.rating - a.rating
        return 0
      })
  }, [q, selectedCategory, minPrice, maxPrice, sort])

  const applyCategoryToUrl = (category: string) => {
    const next = new URLSearchParams(params)
    if (category) next.set('cat', category)
    else next.delete('cat')
    setParams(next)
  }

  const onSelectCategory = (category: string) => {
    setSelectedCategory(category)
    applyCategoryToUrl(category)
  }

  return (
    <>
      <PageHeader title="Shop" crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />

      <div className="section">
        <div className="container">
          <div className="shopLayout">
            <aside className="sidebar">
              <div className="panel">
                <div className="panelTitle">Categories</div>
                <div className="filterList">
                  <label className="filterItem">
                    <input
                      type="radio"
                      name="cat"
                      checked={!selectedCategory}
                      onChange={() => onSelectCategory('')}
                    />
                    <span>All</span>
                  </label>
                  {categories.map((c) => (
                    <label className="filterItem" key={c}>
                      <input
                        type="radio"
                        name="cat"
                        checked={selectedCategory === c}
                        onChange={() => onSelectCategory(c)}
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="panel">
                <div className="panelTitle">Price</div>
                <div className="priceGrid">
                  <div className="field">
                    <div className="label">Min</div>
                    <input
                      className="input"
                      type="number"
                      value={minPrice}
                      min={0}
                      onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div className="field">
                    <div className="label">Max</div>
                    <input
                      className="input"
                      type="number"
                      value={maxPrice}
                      min={0}
                      onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
                    />
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>
                  Demo filter (no backend)
                </div>
              </div>

              <div className="panel">
                <div className="panelTitle">Shipping</div>
                <label className="filterItem">
                  <input type="checkbox" defaultChecked />
                  <span>Free Shipping</span>
                </label>
                <label className="filterItem">
                  <input type="checkbox" />
                  <span>Same Day Delivery</span>
                </label>
              </div>
            </aside>

            <section className="content">
              <div className="shopTopbar">
                <div>
                  <div className="muted" style={{ fontSize: 13 }}>
                    {q ? `Search: "${q}"` : 'Showing all products'}
                    {selectedCategory ? ` · Category: ${selectedCategory}` : ''}
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 4 }}>
                    {filtered.length} product{filtered.length === 1 ? '' : 's'}
                  </div>
                </div>

                <div className="sortRow">
                  <div className="label">Sort</div>
                  <select className="select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                    <option value="featured">Featured</option>
                    <option value="rating">Rating</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="productGrid">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            </section>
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
