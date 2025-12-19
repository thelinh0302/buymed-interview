import type { ShopProduct } from '../types'

export type CartItem = {
  product: ShopProduct
  qty: number
}

export function CartSummary({ items }: { items: CartItem[] }) {
  const total = items.reduce((sum, it) => sum + it.product.price * it.qty, 0)

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-md dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">No items in cart.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{product.name}</div>
                <div className="text-xs text-slate-500">x{qty} · {(product.price).toLocaleString('vi-VN')} ₫</div>
              </div>
              <div className="text-sm font-semibold">{(product.price * qty).toLocaleString('vi-VN')} ₫</div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
        <span className="text-sm text-slate-600 dark:text-slate-400">Total</span>
        <span className="text-base font-bold">{total.toLocaleString('vi-VN')} ₫</span>
      </div>
      <button
        className="mt-4 w-full rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-2 text-white shadow-sm transition-colors hover:from-brand-600 hover:to-brand-400 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-brand-400"
        disabled={items.length === 0}
      >
        Checkout
      </button>
    </aside>
  )
}

export default CartSummary
