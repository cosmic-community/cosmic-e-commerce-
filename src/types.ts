// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, unknown>
  type: string
  created_at?: string
  modified_at?: string
}

// Image file type
export interface CosmicImage {
  url: string
  imgix_url: string
}

// Collection type
export interface Collection extends CosmicObject {
  type: 'collections'
  metadata: {
    name: string
    description?: string
    featured_image?: CosmicImage
  }
}

// Product type
export interface Product extends CosmicObject {
  type: 'products'
  metadata: {
    name: string
    description?: string
    price: number
    images?: CosmicImage[]
    collection?: Collection
    in_stock: boolean
  }
}

// Rating type for select-dropdown
export interface Rating {
  key: string
  value: string
}

// Review type
export interface Review extends CosmicObject {
  type: 'reviews'
  metadata: {
    product: Product
    customer_name: string
    rating: Rating
    comment?: string
    verified_purchase: boolean
  }
}

// API response type
export interface CosmicResponse<T> {
  objects: T[]
  total: number
}