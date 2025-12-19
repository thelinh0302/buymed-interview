import type { ShopProduct } from '../types'
import ProductRow from './ProductRow'

export function ProductTable({
  products,
  quantities,
  onChangeQuantity,
}: {
  products: ShopProduct[]
  quantities: Record<number, number>
  onChangeQuantity: (id: number, qty: number) => void
}) {
  if (!products.length) {
    return (
      <div className="rounded-xl border border-dashed border-brand-200 p-8 text-center text-brand-600 dark:border-slate-700">
        No products found. Try adjusting your search or filters.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-brand-50/80 dark:bg-slate-800/60">
          <tr>
            <th className="px-4 py-3 font-semibold">Product</th>
            <th className="px-4 py-3 font-semibold">Price</th>
            <th className="px-4 py-3 font-semibold">Prescription</th>
            <th className="px-4 py-3 font-semibold">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              quantity={quantities[p.id] ?? 0}
              onChange={(q) => onChangeQuantity(p.id, q)}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable
