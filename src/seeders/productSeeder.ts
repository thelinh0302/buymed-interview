import type { ProductRepository } from '../repositories/ProductRepository'
import { makeProducts } from '../factories/productFactory'

export async function seedProducts(repo: ProductRepository, count = 20) {
  const items = makeProducts(count)
  await repo.createMany(items)
}
