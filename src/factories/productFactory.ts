import type { Product } from '../domain/product'

const categories = ['Analgesics', 'Antibiotics', 'Vitamins', 'Dermatology', 'Cardiology', 'Endocrinology'] as const

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomId() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  ).toUpperCase()
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function titleCase(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function makeProduct(partial: Partial<Product> = {}): Product {
  const category = partial.category ?? pick(categories)
  const baseName = titleCase(pick(['alpha', 'beta', 'gamma', 'delta', 'omega', 'nova', 'max']))
  const name = partial.name ?? `${baseName} ${category}`

  return {
    id: partial.id ?? randomId(),
    name,
    category,
    price: partial.price ?? Number((randomInt(500, 5000) / 100).toFixed(2)),
    stock: partial.stock ?? randomInt(0, 500),
    createdAt: partial.createdAt ?? new Date().toISOString(),
  }
}

export function makeProducts(n: number): Product[] {
  return Array.from({ length: n }, () => makeProduct())
}
