import type { Product } from '../domain/product'

export interface ProductRepository {
  list(): Promise<Product[]>
  createMany(products: Product[]): Promise<void>
  clearAll(): Promise<void>
}

export type Repositories = {
  productRepo: ProductRepository
}
