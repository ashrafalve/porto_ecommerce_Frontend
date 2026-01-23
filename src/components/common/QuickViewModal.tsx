import type { Product } from '../../types'

interface Props {
  open: boolean
  product: Product | null
  onClose: () => void
}

export default function QuickViewModal({ open, product, onClose }: Props) {
  if (!open || !product) return null

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modalHeader">
          <strong>{product.title}</strong>
          <button type="button" className="iconBtn" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="modalBody">
          <div className="modalGrid">
            <img src={product.image} alt={product.imageAlt ?? ''} className="pageImage" />
            <div>
              <div className="muted" style={{ fontSize: 13 }}>
                {product.categories.join(', ')}
              </div>
              <div style={{ marginTop: 8, fontWeight: 800, fontSize: 18 }}>
                ${product.price.toFixed(2)}
              </div>
              {product.oldPrice != null ? (
                <div className="muted" style={{ textDecoration: 'line-through', marginTop: 4 }}>
                  ${product.oldPrice.toFixed(2)}
                </div>
              ) : null}
              <div style={{ marginTop: 12, color: '#555', fontSize: 14 }}>
                Quick view modal placeholder (no backend).
              </div>
            </div>
          </div>

          <div className="modalActions">
            <button type="button" className="btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
