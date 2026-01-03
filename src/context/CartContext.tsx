import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'

import type { CartItem, Product } from '../types'

interface CartContextValue {
  items: CartItem[]
  totalQty: number
  subtotal: number
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((x) => x.product.id === product.id)
      if (!existing) return [...prev, { product, qty: 1 }]
      return prev.map((x) =>
        x.product.id === product.id ? { ...x, qty: x.qty + 1 } : x,
      )
    })
  }

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((x) => x.product.id !== productId))
  }

  const clearCart = () => setItems([])

  const totals = useMemo(() => {
    const totalQty = items.reduce((sum, i) => sum + i.qty, 0)
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.product.price, 0)
    return { totalQty, subtotal }
  }, [items])

  const value: CartContextValue = {
    items,
    totalQty: totals.totalQty,
    subtotal: totals.subtotal,
    addItem,
    removeItem,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
