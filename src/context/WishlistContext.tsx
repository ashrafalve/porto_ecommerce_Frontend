import {
  createContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'

import type { Product, WishlistItem } from '../types'

interface WishlistContextValue {
  items: WishlistItem[]
  count: number
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

export { WishlistContext }

export function WishlistProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<WishlistItem[]>([])

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((x) => x.product.id === product.id)
      if (existing) return prev
      return [...prev, { product }]
    })
  }

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((x) => x.product.id !== productId))
  }

  const isInWishlist = (productId: string) => {
    return items.some((x) => x.product.id === productId)
  }

  const clearWishlist = () => setItems([])

  const count = useMemo(() => items.length, [items])

  const value: WishlistContextValue = {
    items,
    count,
    addItem,
    removeItem,
    isInWishlist,
    clearWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

