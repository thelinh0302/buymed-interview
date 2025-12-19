import type { Product } from '../domain/product'
import type { ProductRepository } from './ProductRepository'

export class InMemoryProductRepository implements ProductRepository {
  private items: Product[] = []

  async list(): Promise<Product[]> {
    // Return a copy sorted by createdAt desc
    return [...this.items].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async createMany(products: Product[]): Promise<void> {
    this.items.push(...products)
  }

  async clearAll(): Promise<void> {
    this.items = []
  }
}
