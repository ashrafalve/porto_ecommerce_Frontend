export interface Product {
  id: string
  title: string
  categories: string[]
  price: number
  oldPrice?: number
  rating: number
  badges?: string[]
  image: string
  imageAlt?: string
}

export interface CartItem {
  product: Product
  qty: number
}

export interface WishlistItem {
  product: Product
}

export interface Banner {
  id: string
  title: string
  subtitle?: string
  image: string
  link: string
}
