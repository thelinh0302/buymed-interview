import type { Product } from '../domain/product'

export function ProductsList({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-brand-200 p-8 text-center text-brand-600 dark:border-slate-700">
        No products yet. Seed some demo data to get started.
      </div>
    )
  }

  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-brand-50/80 dark:bg-slate-800/60">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Category</th>
            <th className="px-4 py-3 font-semibold text-right">Price</th>
            <th className="px-4 py-3 font-semibold text-right">Stock</th>
            <th className="px-4 py-3 font-semibold">Created</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="odd:bg-white even:bg-slate-50/50 transition-colors hover:bg-brand-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/60 dark:hover:bg-slate-800">
              <td className="px-4 py-2">{p.name}</td>
              <td className="px-4 py-2">{p.category}</td>
              <td className="px-4 py-2 text-right">${'{'}p.price.toFixed(2){'}'}</td>
              <td className="px-4 py-2 text-right">{p.stock}</td>
              <td className="px-4 py-2">{new Date(p.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductsList
