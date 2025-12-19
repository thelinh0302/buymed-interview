import type { ShopProduct } from '../types'

export function ProductRow({
  product,
  quantity,
  onChange,
}: {
  product: ShopProduct
  quantity: number
  onChange: (qty: number) => void
}) {
  const dec = () => onChange(Math.max(0, Math.min(99, quantity - 1)))
  const inc = () => onChange(Math.max(0, Math.min(99, quantity + 1)))

  return (
    <tr className="odd:bg-white even:bg-slate-50/50 transition-colors hover:bg-brand-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/60 dark:hover:bg-slate-800">
      <td className="px-4 py-3">
        <div className="font-medium">{product.name}</div>
        <div className="mt-0.5 text-xs text-slate-500">{product.category}</div>
      </td>
      <td className="px-4 py-3">
        <span className="rounded bg-brand-50 px-2 py-1 text-xs text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
          {(product.price).toLocaleString('vi-VN')} ₫
        </span>
      </td>
      <td className="px-4 py-3">
        {product.isPrescription && (
          <span className="inline-flex items-center rounded-full bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">Rx</span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="inline-flex items-center gap-2">
          <button
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-100 text-brand-900 shadow-sm transition-colors hover:bg-brand-200 disabled:opacity-50 dark:bg-brand-900 dark:text-brand-100 dark:hover:bg-brand-800"
            onClick={dec}
            disabled={quantity <= 0}
            aria-label="Decrease"
          >
            −
          </button>
          <input
            type="number"
            min={0}
            max={99}
            value={quantity}
            onChange={(e) => {
              const v = Number(e.target.value)
              if (Number.isNaN(v)) return
              onChange(Math.max(0, Math.min(99, v)))
            }}
            className="h-8 w-16 rounded-md border border-brand-200 bg-white text-center text-sm outline-none ring-brand-400 focus:ring-2 dark:border-brand-800 dark:bg-slate-900"
          />
          <button
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-100 text-brand-900 shadow-sm transition-colors hover:bg-brand-200 disabled:opacity-50 dark:bg-brand-900 dark:text-brand-100 dark:hover:bg-brand-800"
            onClick={inc}
            disabled={quantity >= 99}
            aria-label="Increase"
          >
            +
          </button>
        </div>
      </td>
    </tr>
  )
}

export default ProductRow
